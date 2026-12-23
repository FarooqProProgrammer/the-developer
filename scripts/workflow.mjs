#!/usr/bin/env node
/**
 * Deterministic side of the developer workflow. Zero dependencies.
 *
 *   init                     scaffold specs/ plans/ tasks/ rules/ into the project
 *   new "<title>"            create the next numbered spec
 *   scaffold plan|tasks <id> create a plan/tasks file, only if the gate passes
 *   gate plan|tasks|implement <id>
 *   approve spec|plan <id>   developer only
 *   analyze <id>             cross-check spec, plan and tasks
 *   status                   where every feature stands and what comes next
 *   session                  context for the SessionStart hook
 *
 * Exit codes: 0 ok, 1 blocked or findings, 2 usage error.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const PLUGIN = join(dirname(fileURLToPath(import.meta.url)), "..");
const PROJECT = process.env.CLAUDE_PROJECT_DIR || process.cwd();

const SCAFFOLD = [
  "specs/_template.md",
  "specs/README.md",
  "plans/_template.md",
  "plans/README.md",
  "tasks/_template.md",
  "tasks/README.md",
  "rules/workflow.md",
  "rules/coding-standards.md",
  "rules/constitution.md",
];

class Blocked extends Error {}
class Usage extends Error {}

const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const rel = (path) => relative(PROJECT, path).replaceAll("\\", "/");

function docs(kind) {
  const dir = join(PROJECT, kind);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /^\d{4}-.+\.md$/.test(f))
    .sort()
    .map((f) => ({ id: f.slice(0, 4), name: f.slice(0, -3), path: join(dir, f) }));
}

function find(kind, ref) {
  const id = String(ref).match(/^\d+/)?.[0]?.padStart(4, "0");
  if (!id) throw new Usage(`"${ref}" is not a feature id (expected e.g. 0001)`);
  const matches = docs(kind).filter((d) => d.id === id);
  if (matches.length > 1) {
    throw new Blocked(`${kind}/ has ${matches.length} files numbered ${id}; renumber one of them`);
  }
  return matches[0] || null;
}

function status(doc) {
  const front = read(doc.path).match(/^---\n([\s\S]*?)\n---/)?.[1] || "";
  return front.match(/^status:\s*([\w-]+)/m)?.[1] || "unknown";
}

/** Text of one `## Heading` section, without HTML comments. */
function section(text, heading) {
  const body = text.replace(/<!--[\s\S]*?-->/g, "");
  const start = body.search(new RegExp(`^## ${heading}\\s*$`, "m"));
  if (start < 0) return "";
  const rest = body.slice(start).split("\n").slice(1).join("\n");
  const end = rest.search(/^## /m);
  return end < 0 ? rest : rest.slice(0, end);
}

const criteriaIds = (text) => [...new Set(text.match(/\bAC\d+\b/g) || [])];

function parseTasks(text) {
  const tasks = [];
  let wave = 0;
  for (const line of text.replace(/<!--[\s\S]*?-->/g, "").split("\n")) {
    const heading = line.match(/^## Wave (\d+)/);
    if (heading) wave = Number(heading[1]);
    const task = line.match(/^- \[( |x|X)\] \*\*(T\d+)\b/);
    if (task) {
      tasks.push({ id: task[2], done: task[1] !== " ", wave, fields: {} });
      continue;
    }
    const field = line.match(/^\s+- ([A-Za-z ]+):\s*(.*)$/);
    if (field && tasks.length) tasks.at(-1).fields[field[1].toLowerCase()] = field[2].trim();
  }
  return tasks;
}

const taskFiles = (t) =>
  (t.fields.files || "")
    .split(",")
    .map((f) => f.replaceAll("`", "").trim())
    .filter(Boolean);

function gate(stage, ref) {
  const spec = find("specs", ref);
  if (!spec) throw new Blocked(`no spec numbered ${ref}; write the spec first`);
  const needApproved = (doc, label) => {
    const s = status(doc);
    if (s !== "approved") {
      throw new Blocked(`${rel(doc.path)} is "${s}", not "approved"; the developer must approve the ${label}`);
    }
  };
  needApproved(spec, "spec");
  if (stage === "plan") return { spec };
  const plan = find("plans", ref);
  if (!plan) throw new Blocked(`no plan for ${spec.name}; write the plan first`);
  needApproved(plan, "plan");
  if (stage === "tasks") return { spec, plan };
  if (stage !== "implement") throw new Usage(`unknown stage "${stage}"`);
  const tasks = find("tasks", ref);
  if (!tasks) throw new Blocked(`no tasks for ${spec.name}; break the plan into tasks first`);
  return { spec, plan, tasks };
}

function analyze(ref) {
  const spec = find("specs", ref);
  if (!spec) throw new Blocked(`no spec numbered ${ref}`);
  const plan = find("plans", ref);
  const taskDoc = find("tasks", ref);
  const findings = [];
  const add = (level, message) => findings.push({ level, message });

  const specText = read(spec.path);
  const wanted = criteriaIds(section(specText, "Acceptance criteria"));
  if (!wanted.length) add("CRITICAL", "spec has no numbered acceptance criteria (AC1, AC2, ...)");
  if (/<[A-Za-z][^>\n]*>|Given \.\.\./.test(specText.replace(/<!--[\s\S]*?-->/g, ""))) {
    add("WARNING", "spec may still contain template placeholders");
  }
  const open = section(specText, "Open questions")
    .split("\n")
    .filter((l) => /^\s*- (?!\[x\])\S/i.test(l) && !/^\s*- (none|—|-)\.?\s*$/i.test(l));
  if (open.length) add("WARNING", `spec has ${open.length} open question(s); run clarify`);

  if (plan) {
    const covered = criteriaIds(section(read(plan.path), "Acceptance criteria coverage"));
    for (const id of wanted.filter((c) => !covered.includes(c))) add("CRITICAL", `plan does not cover ${id}`);
    for (const id of covered.filter((c) => !wanted.includes(c))) add("WARNING", `plan covers ${id}, which the spec does not define`);
  }

  if (taskDoc) {
    if (!plan) add("CRITICAL", "tasks exist without a plan");
    const tasks = parseTasks(read(taskDoc.path));
    if (!tasks.length) add("CRITICAL", "tasks file has no tasks");
    const byId = new Map();
    for (const t of tasks) {
      if (byId.has(t.id)) add("CRITICAL", `${t.id} is defined twice`);
      byId.set(t.id, t);
    }
    const covered = new Set(tasks.flatMap((t) => criteriaIds(t.fields.covers || "")));
    for (const id of wanted.filter((c) => !covered.has(c))) add("CRITICAL", `no task covers ${id}`);
    for (const t of tasks) {
      if (!t.fields["done when"]) add("CRITICAL", `${t.id} has no "Done when" check`);
      if (!taskFiles(t).length) add("CRITICAL", `${t.id} lists no files`);
      for (const dep of (t.fields["depends on"] || "").match(/T\d+/g) || []) {
        const other = byId.get(dep);
        if (!other) add("CRITICAL", `${t.id} depends on ${dep}, which does not exist`);
        else if (other.wave > t.wave) add("CRITICAL", `${t.id} depends on ${dep} from a later wave`);
        else if (other.wave === t.wave && /^yes/i.test(t.fields.parallel || "")) {
          add("CRITICAL", `${t.id} is parallel but depends on ${dep} in the same wave`);
        }
      }
    }
    const parallel = tasks.filter((t) => /^yes/i.test(t.fields.parallel || ""));
    for (const [i, a] of parallel.entries()) {
      for (const b of parallel.slice(i + 1).filter((x) => x.wave === a.wave)) {
        const shared = taskFiles(a).filter((f) => taskFiles(b).includes(f));
        if (shared.length) add("CRITICAL", `${a.id} and ${b.id} run in parallel but both touch ${shared.join(", ")}`);
      }
    }
  }
  return { name: spec.name, findings };
}

function nextStep(spec) {
  const s = status(spec);
  if (s === "done") return "done";
  if (s !== "approved") return `review spec, then approve spec ${spec.id}`;
  const plan = find("plans", spec.id);
  if (!plan) return `plan ${spec.id}`;
  if (status(plan) !== "approved") return `review plan, then approve plan ${spec.id}`;
  const doc = find("tasks", spec.id);
  if (!doc) return `tasks ${spec.id}`;
  const tasks = parseTasks(read(doc.path));
  const done = tasks.filter((t) => t.done).length;
  if (status(doc) === "done") return "done";
  if (tasks.length && done === tasks.length) return `verify and finish ${spec.id}`;
  return `implement ${spec.id} (${done}/${tasks.length} tasks done)`;
}

function statusReport() {
  const specs = docs("specs");
  if (!specs.length) return "No specs yet. Start with: specify <what you want to build>";
  return specs.map((s) => `${s.name} [spec: ${status(s)}] -> ${nextStep(s)}`).join("\n");
}

function writeNew(path, content) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, { flag: "wx" });
}

const template = (kind) => {
  const own = join(PROJECT, kind, "_template.md");
  return read(existsSync(own) ? own : join(PLUGIN, kind, "_template.md"));
};

function init() {
  const created = [];
  for (const file of SCAFFOLD) {
    const target = join(PROJECT, file);
    if (existsSync(target)) continue;
    writeNew(target, read(join(PLUGIN, file)));
    created.push(file);
  }
  return created.length ? `Created:\n  ${created.join("\n  ")}` : "Already set up; nothing changed.";
}

function newSpec(title) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50).replace(/-$/, "");
  if (!slug) throw new Usage('usage: new "<title with letters or digits>"');
  const ids = ["specs", "plans", "tasks"].flatMap((k) => docs(k).map((d) => Number(d.id)));
  const id = String(Math.max(0, ...ids) + 1).padStart(4, "0");
  const path = join(PROJECT, "specs", `${id}-${slug}.md`);
  writeNew(path, template("specs").replace("id: NNNN", `id: ${id}`).replaceAll("<Feature name>", () => title));
  return rel(path);
}

function scaffold(kind, ref) {
  if (kind !== "plan" && kind !== "tasks") throw new Usage("usage: scaffold plan|tasks <id>");
  const { spec } = gate(kind, ref);
  const folder = kind === "plan" ? "plans" : "tasks";
  const existing = find(folder, ref);
  if (existing) return rel(existing.path);
  const title = read(spec.path).match(/^# (.+)$/m)?.[1] || spec.name;
  const path = join(PROJECT, folder, `${spec.name}.md`);
  writeNew(
    path,
    template(folder)
      .replace("id: NNNN", `id: ${spec.id}`)
      .replaceAll("NNNN-<slug>", spec.name)
      .replaceAll("<Feature name>", () => title),
  );
  return rel(path);
}

function approve(kind, ref) {
  if (kind !== "spec" && kind !== "plan") throw new Usage("usage: approve spec|plan <id>");
  const doc = find(`${kind}s`, ref);
  if (!doc) throw new Blocked(`no ${kind} numbered ${ref}`);
  if (kind === "plan") gate("plan", ref);
  const text = read(doc.path);
  const updated = text.replace(/^(---\n(?:(?!---\n).*\n)*?status:)\s*draft\b.*$/m, "$1 approved");
  if (updated === text) throw new Blocked(`${rel(doc.path)} is "${status(doc)}", only a draft can be approved`);
  writeFileSync(doc.path, updated);
  return `${rel(doc.path)} approved`;
}

function session() {
  return [
    "<developer-workflow>",
    "This project can use the developer plugin's workflow: constitution -> specify -> clarify -> plan -> tasks -> analyze -> implement -> finish.",
    "- Before a request to build, change or fix something, use the `use-developer` skill to pick the stage and skill.",
    "- A stage starts only when the previous document is `status: approved`. Only the developer approves.",
    "- Write the failing test first (`test-driven-development`); find the root cause before fixing (`systematic-debugging`).",
    "- Claim done only after fresh evidence (`verification-before-completion`).",
    "The developer's own instructions override this workflow.",
    ...(docs("specs").length ? ["", "Current state:", statusReport()] : []),
    "</developer-workflow>",
  ].join("\n");
}

function main([command, ...args]) {
  const need = (value, usage) => {
    if (!value) throw new Usage(`usage: ${usage}`);
    return value;
  };
  switch (command) {
    case "init":
      return init();
    case "new":
      return newSpec(need(args.join(" ").trim(), 'new "<title>"'));
    case "scaffold":
      return scaffold(args[0], need(args[1], "scaffold plan|tasks <id>"));
    case "gate":
      gate(args[0], need(args[1], "gate plan|tasks|implement <id>"));
      return "PASS";
    case "approve":
      return approve(args[0], need(args[1], "approve spec|plan <id>"));
    case "analyze": {
      const { name, findings } = analyze(need(args[0], "analyze <id>"));
      if (findings.some((f) => f.level === "CRITICAL")) process.exitCode = 1;
      if (!findings.length) return `${name}: consistent, no findings`;
      return [`${name}:`, ...findings.map((f) => `  ${f.level}: ${f.message}`)].join("\n");
    }
    case "status":
      return statusReport();
    case "session":
      return session();
    default:
      throw new Usage("commands: init, new, scaffold, gate, approve, analyze, status, session");
  }
}

try {
  console.log(main(process.argv.slice(2)));
} catch (error) {
  if (error instanceof Blocked) {
    console.error(`BLOCKED: ${error.message}`);
    process.exit(1);
  }
  if (error instanceof Usage) {
    console.error(error.message);
    process.exit(2);
  }
  throw error;
}
