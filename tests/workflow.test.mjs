import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const SCRIPT = fileURLToPath(new URL("../scripts/workflow.mjs", import.meta.url));

function project() {
  const dir = mkdtempSync(join(tmpdir(), "wf-"));
  const run = (...args) => {
    const r = spawnSync(process.execPath, [SCRIPT, ...args], {
      env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
      encoding: "utf8",
    });
    return { code: r.status, out: r.stdout + r.stderr };
  };
  const edit = (file, from, to) => {
    const path = join(dir, file);
    const text = readFileSync(path, "utf8");
    assert.ok(text.includes(from), `${file} lacks ${from}`);
    writeFileSync(path, text.replace(from, to));
  };
  return { dir, run, edit };
}

const task = (id, wave, extra = {}) => {
  const f = { Files: `src/${id}.js`, Covers: "AC1", "Done when": "npm test", "Depends on": "—", Parallel: "no", ...extra };
  return `## Wave ${wave}\n- [ ] **${id} — x**\n` + Object.entries(f).map(([k, v]) => `  - ${k}: ${v}`).join("\n") + "\n";
};

function planned() {
  const p = project();
  p.run("init");
  p.run("new", "User login");
  p.run("approve", "spec", "1");
  p.run("scaffold", "plan", "1");
  p.run("approve", "plan", "1");
  p.run("scaffold", "tasks", "1");
  return p;
}

const writeTasks = (p, ...tasks) =>
  writeFileSync(join(p.dir, "tasks/0001-user-login.md"), `---\nstatus: in-progress\n---\n${tasks.join("\n")}`);

test("init is idempotent and keeps existing files", () => {
  const p = project();
  assert.match(p.run("init").out, /rules\/constitution\.md/);
  writeFileSync(join(p.dir, "rules/constitution.md"), "mine");
  assert.match(p.run("init").out, /nothing changed/);
  assert.equal(readFileSync(join(p.dir, "rules/constitution.md"), "utf8"), "mine");
});

test("specs are numbered in order", () => {
  const p = project();
  assert.match(p.run("new", "User login").out, /specs\/0001-user-login\.md/);
  assert.match(p.run("new", "Pay with $& card").out, /specs\/0002-pay-with-card\.md/);
  assert.match(readFileSync(join(p.dir, "specs/0002-pay-with-card.md"), "utf8"), /# Pay with \$& card/);
  assert.equal(p.run("new", "!!!").code, 2);
});

test("gates block until each document is approved", () => {
  const p = project();
  p.run("new", "User login");
  let r = p.run("scaffold", "plan", "0001");
  assert.equal(r.code, 1);
  assert.match(r.out, /BLOCKED.*"draft"/);
  assert.equal(p.run("approve", "plan", "1").code, 1);
  assert.equal(p.run("approve", "spec", "1").code, 0);
  assert.equal(p.run("approve", "spec", "1").code, 1);
  assert.equal(p.run("scaffold", "plan", "1").code, 0);
  assert.match(p.run("scaffold", "tasks", "1").out, /BLOCKED.*plan/);
  p.run("approve", "plan", "1");
  assert.equal(p.run("gate", "implement", "1").code, 1);
  assert.equal(p.run("scaffold", "tasks", "1").code, 0);
  assert.equal(p.run("gate", "implement", "1").code, 0);
});

test("analyze accepts consistent documents", () => {
  const p = planned();
  writeTasks(p, task("T1", 1));
  const r = p.run("analyze", "1");
  assert.equal(r.code, 0, r.out);
  assert.doesNotMatch(r.out, /CRITICAL/);
});

test("analyze finds uncovered criteria", () => {
  const p = planned();
  p.edit("specs/0001-user-login.md", "## Open questions", "- [ ] **AC2**: more\n\n## Open questions");
  writeTasks(p, task("T1", 1));
  const r = p.run("analyze", "1");
  assert.equal(r.code, 1);
  assert.match(r.out, /plan does not cover AC2/);
  assert.match(r.out, /no task covers AC2/);
});

test("analyze finds unsafe parallel tasks and bad dependencies", () => {
  const p = planned();
  writeTasks(
    p,
    task("T1", 1, { "Depends on": "T9" }),
    task("T2", 2, { Files: "`a.js`, `b.js`", Parallel: "yes (Wave 2)" }),
    task("T3", 2, { Files: "`b.js`", Parallel: "yes (Wave 2)", "Depends on": "T2", "Done when": "" }),
  );
  const { out } = p.run("analyze", "1");
  assert.match(out, /T9, which does not exist/);
  assert.match(out, /T2 and T3 run in parallel but both touch b\.js/);
  assert.match(out, /T3 is parallel but depends on T2/);
  assert.match(out, /T3 has no "Done when"/);
});

test("status and session report the next step", () => {
  const p = planned();
  writeTasks(p, task("T1", 1));
  assert.match(p.run("status").out, /implement 0001 \(0\/1 tasks done\)/);
  assert.match(p.run("session").out, /Current state:\n0001-user-login/);
});
