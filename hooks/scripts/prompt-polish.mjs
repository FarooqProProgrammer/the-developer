#!/usr/bin/env node
/**
 * Prompt polish hook — runs the prompt-polisher agent on Claude Haiku 5.5.
 *
 * Invokes: claude -p --bare --model claude-haiku-5-5 --agent prompt-polisher
 * (--bare skips hooks so this does not recurse)
 *
 * Cursor (beforeSubmitPrompt): cannot replace the prompt; injects restatement.
 * Claude Code (UserPromptSubmit): injects additionalContext with the rewrite.
 *
 * Skip: //raw, slash commands, short prompts, missing claude CLI, errors.
 * Override model with PROMPT_POLISH_MODEL (default: claude-haiku-5-5).
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = process.env.CLAUDE_PLUGIN_ROOT || join(__dirname, "..", "..");
const MODEL = process.env.PROMPT_POLISH_MODEL || "claude-haiku-5-5";
const AGENT = process.env.PROMPT_POLISH_AGENT || "prompt-polisher";
const WORD_THRESHOLD = Number(process.env.PROMPT_POLISH_MIN_WORDS || 4);
const TIMEOUT_MS = Number(process.env.PROMPT_POLISH_TIMEOUT_MS || 25000);
const CLAUDE_BIN = process.env.CLAUDE_BIN || "claude";

const SYSTEM = `You are the prompt-polisher agent. Rewrite raw user prompts into clear professional engineering prompts for a coding agent.
Follow the prompt-polish skill.
Rules:
- Preserve the user's intent. Do not invent requirements, files, or acceptance criteria.
- Structure: goal, context, constraints, deliverables, done-when — only when recoverable from the input.
- Be concise. Return ONLY the polished prompt text — no preamble, no quotes, no "here is".
- If the input is already clear and professional, return it with minimal cleanup.
- Do not answer or implement the task.`;

function failOpen(extra = {}) {
  process.stdout.write(JSON.stringify({ continue: true, ...extra }));
  process.exit(0);
}

function readStdin() {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function extractPrompt(raw) {
  const text = (raw || "").trim();
  if (!text) return "";
  try {
    const data = JSON.parse(text);
    return String(data.prompt || data.user_prompt || data.message || "").trim();
  } catch {
    return text;
  }
}

function shouldSkip(prompt) {
  if (!prompt) return true;
  if (prompt.startsWith("//raw")) return true;
  if (/^\/[a-zA-Z]/.test(prompt)) return true;
  const words = prompt.split(/\s+/).filter(Boolean);
  if (words.length < WORD_THRESHOLD) return true;
  return false;
}

function resolveAgentsFile() {
  const candidates = [
    join(PLUGIN_ROOT, "agents", "prompt-polisher.md"),
    join(process.cwd(), "agents", "prompt-polisher.md"),
  ];
  return candidates.find((p) => existsSync(p)) || null;
}

function buildAgentsJson(agentFile) {
  // Inline agent definition for --agents so Claude can load prompt-polisher
  // even when the plugin agents dir is not on the default search path.
  let body = "";
  try {
    body = readFileSync(agentFile, "utf8");
  } catch {
    body = "";
  }
  const prompt = body.replace(/^---[\s\S]*?---\s*/, "").trim() || SYSTEM;
  return JSON.stringify({
    [AGENT]: {
      description:
        "Converts a raw or casual user prompt into a clear professional engineering prompt.",
      prompt,
    },
  });
}

function runClaudeAgent(rawPrompt) {
  return new Promise((resolve) => {
    const agentFile = resolveAgentsFile();
    const agentsJson = agentFile ? buildAgentsJson(agentFile) : null;

    const userMessage =
      `Rewrite the following raw prompt into a professional engineering prompt. ` +
      `Return ONLY the polished prompt text.\n\n---\n${rawPrompt}\n---`;

    const args = [
      "-p",
      "--bare",
      "--model",
      MODEL,
      "--tools",
      "",
      "--max-turns",
      "1",
      "--system-prompt",
      SYSTEM,
      "--output-format",
      "text",
    ];

    if (agentsJson) {
      args.push("--agents", agentsJson, "--agent", AGENT);
    }

    args.push(userMessage);

    const child = spawn(CLAUDE_BIN, args, {
      cwd: PLUGIN_ROOT,
      env: {
        ...process.env,
        // Avoid nested hook recursion / interactive prompts
        CLAUDE_CODE_SIMPLE: "1",
      },
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      try {
        child.kill("SIGTERM");
      } catch {
        /* ignore */
      }
      resolve(null);
    }, TIMEOUT_MS);

    child.stdout.on("data", (d) => {
      stdout += d.toString("utf8");
    });
    child.stderr.on("data", (d) => {
      stderr += d.toString("utf8");
    });
    child.on("error", () => {
      clearTimeout(timer);
      resolve(null);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code !== 0) {
        resolve(null);
        return;
      }
      const out = stdout.trim();
      resolve(out || null);
    });
  });
}

function saveSidecar(original, polished) {
  try {
    const dir = join(process.cwd(), ".prompt-polish");
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, "last.json"),
      JSON.stringify(
        {
          at: new Date().toISOString(),
          model: MODEL,
          agent: AGENT,
          original,
          polished,
        },
        null,
        2
      ),
      "utf8"
    );
  } catch {
    /* ignore */
  }
}

const raw = readStdin();
const prompt = extractPrompt(raw);

if (shouldSkip(prompt)) {
  failOpen();
}

const polished = await runClaudeAgent(prompt);

if (!polished || polished === prompt) {
  failOpen();
}

saveSidecar(prompt, polished);

const context =
  `Professional restatement of the user prompt (prompt-polisher agent / ${MODEL} — prefer this framing; ` +
  `if it conflicts with the original wording, honour the original):\n\n${polished}`;

process.stdout.write(
  JSON.stringify({
    continue: true,
    additional_context: context,
    additionalContext: context,
    hookSpecificOutput: {
      hookEventName: "UserPromptSubmit",
      additionalContext: context,
    },
  })
);
process.exit(0);
