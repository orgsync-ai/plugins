// @ts-check
// Capture, step 1: the text an extractor may read. It keeps what the person and the assistant wrote and
// drops everything else: tool results and tool inputs (a tool's name may stay, as `[tool: Name]`), thinking, attachments, images,
// system reminders and injected context, `_meta` and `mcpMeta` (Claude Code stores result `_meta` there, card tokens
// included), compaction summaries and subagent turns. Dropping tool results is the main defence against prompt injection as well
// as the main size cut. Secrets are masked. An unknown transcript format is refused, never guessed.
import { CREDENTIAL_PATTERNS, INVISIBLE, LOCAL_SECRET_PATTERNS, MASK } from "./gate.js";
import { utf8Length } from "./sha256.js";

/** The secret shapes, with a length for the parts that could otherwise run to the end of a long text from every place in it: a link's
 * scheme, user and password, and how far a password's first digit is looked for. What is longer than that is taken for a secret, never
 * let through. The gate's own list stays the server's, word for word. */
export const SECRET_PATTERNS = Object.freeze([...CREDENTIAL_PATTERNS, ...LOCAL_SECRET_PATTERNS].map(({ source, flags }) => new RegExp(source
  .replace("\\b[a-z][a-z0-9+.-]*:", "[a-z][a-z0-9+.-]{0,64}:")
  .replace("[^\\s:/@]+:[^\\s@]+@[^\\s]+", "(?:[^\\s:/@]{1,512}:(?:[^\\s@]{1,2048}@|[^\\s@]{2048})|[^\\s:/@]{512})[^\\s]*")
  .replace("(?=\\S*[", "(?=\\S{512}|\\S{0,512}["), flags)));

/** Masks credential shapes and Luhn-valid card numbers with `[secret]`. @param {string} text */
export function maskSecrets(text) {
  let masked = text;
  for (const pattern of SECRET_PATTERNS) masked = masked.replace(new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`), MASK);
  return masked.replace(/\b\d(?:[ -]?\d){12,18}\b/g, run => luhn(run.replace(/\D/g, "")) ? MASK : run);
}

/** @param {string} digits */
function luhn(digits) {
  let sum = 0;
  for (let index = 0; index < digits.length; index += 1) {
    let digit = Number(digits[digits.length - 1 - index]);
    if (index % 2 === 1) { digit *= 2; if (digit > 9) digit -= 9; }
    sum += digit;
  }
  return sum % 10 === 0;
}

// Terminal text. A person can paste what a terminal printed, with its colours, cursor moves and raw bytes. OrgSync refuses such
// characters, so they go; but taking one away can join two words and hide a key from the patterns above, whose \b needs an edge,
// and one can stand inside a key. So a secret is looked for in every way the text reads, and masked before anything is removed.
const CONTROL = /[\u0000-\u0008\u000e-\u001f\u007f-\u009f]/, END = "(?:\\u0007|\\u001b\\\\|\\u009c)", BODY = "[^\\u0000-\\u001f\\u007f-\\u009f]*";
/** In order: 1 colours and 2 link wrappers, which leave no gap; then what does: 3 titles and device strings, 4 and 5 cursor moves
 * and other codes, 5 one cut off, 6 character sets (no gap) and 7 the short escapes; at last any control character by itself. An
 * unfinished title or string keeps its words, and a stray escape never takes a letter with it. */
const SEQUENCES = new RegExp(["((?:\\u001b\\[|\\u009b(?=[0-9;:]))[0-9;:]*m)", `((?:\\u001b\\]|\\u009d)8;${BODY}${END})`, `((?:\\u001b[\\]PX^_]|[\\u0090\\u0098\\u009d-\\u009f])${BODY}${END})`,
  "((?:\\u001b\\[|\\u009b(?=[0-?]))[0-?]*(?:[@-~]| q(?![A-Za-z])|[!\"$][a-z]))", "((?:\\u001b\\[|\\u009b(?=[0-?]))[0-?]*)", "(\\u001b[()*+][0-2AB])", "(\\u001b[78=>])", "\\u001b\\\\?", CONTROL.source].join("|"), "g");
const KEPT = 0, GONE = 1, GAP = 2, UNSEEN = 3, WINDOW = 3072, EACH_UNSEEN = new RegExp(INVISIBLE.source, "gu");
const CARD = /\b\d(?:[ -]?\d){12,18}\b/;
/** Each secret shape: as it is; with its last \b left out; and with both left out, tried only where something was taken away.
 * A number must still end at such a place, or part of a longer one would count; a key is told by its letters. */
const SHAPES = [...SECRET_PATTERNS, CARD].map(pattern => {
  const flags = pattern.flags.replace("g", ""), open = pattern.source.replace(/\\b$/, "");
  return { card: pattern === CARD, digits: !/[a-z]/i.test(pattern.source.replace(/\\[a-z]/g, "")), whole: new RegExp(pattern.source, `${flags}g`), open: open === pattern.source ? null : new RegExp(open, `${flags}g`),
    glued: new RegExp(open.replace(/^\\b/, ""), `${flags}y`) };
});
/** How much of a run of digits is a card number, from its start: 0 when none. @param {string} run */
function cardLength(run) {
  for (let end = run.length; end > 0; end -= 1) {
    const digits = run.slice(0, end).replace(/\D/g, "");
    if (digits.length < 13) return 0;
    if (/\d$/.test(run.slice(0, end)) && luhn(digits)) return end;
  }
  return 0;
}

/**
 * A text as the terminal showed it, with no escape sequence or stray control character left, and `[secret]` for every secret in it.
 * Characters nobody can see stay, as emoji and several scripts need them, but a secret is looked for as if they were not there. A text
 * with neither comes back as it is: `maskSecrets` or the gate reads it next.
 * @param {string} text
 */
export function stripTerminal(text) {
  if (!CONTROL.test(text) && !INVISIBLE.test(text)) return text;
  const kind = new Uint8Array(text.length);
  /** @type {{ start: number, end: number, cut: boolean }[]} */
  const codes = [];
  for (const found of text.matchAll(EACH_UNSEEN)) kind.fill(UNSEEN, found.index ?? 0, (found.index ?? 0) + found[0].length);
  for (const found of text.matchAll(SEQUENCES)) {
    const start = found.index ?? 0, end = start + found[0].length;
    kind.fill(GONE, start, end);
    if (!found[1] && !found[2] && !found[6]) kind[start] = GAP;
    if (found[1] || found[4] || found[5] || found[6] || found[7]) codes.push({ start, end, cut: !found[1] && !found[6] });
  }
  /** @type {[number, number][]} */
  const secrets = [];
  /** A reading of the text: its characters, and where each stands. @param {(at: number) => string} show */
  const reading = show => {
    const at = new Int32Array(text.length);
    let out = "", length = 0;
    for (let i = 0; i < text.length; i += 1) { const c = show(i); if (c) { out += c; at[length] = i; length += 1; } }
    return { out, at, length };
  };
  /** @param {{ out: string, at: Int32Array }} view */
  const search = ({ out, at }) => {
    for (const { whole, card } of SHAPES) for (const found of out.matchAll(whole)) {
      if (!card || luhn(found[0].replace(/\D/g, ""))) secrets.push([at[found.index ?? 0] ?? 0, at[(found.index ?? 0) + found[0].length - 1] ?? 0]);
    }
  };
  /** Looks for secrets in a reading that closes up what was taken away, where the two sides of such a place count as an edge.
   * `leads` are the codes whose last characters may be the start of a secret. @param {ReturnType<typeof reading>} view @param {readonly { start: number, end: number }[]} leads */
  const closed = (view, leads) => {
    search(view);
    const { out, at, length } = view, lost = new Uint8Array(length + 1), before = new Int32Array(length + 2);
    for (let p = 0; p <= length; p += 1) {
      const from = p === 0 ? -1 : at[p - 1] ?? 0, to = p === length ? text.length : at[p] ?? 0;
      lost[p] = to - from > 1 ? 1 : 0; before[p + 1] = (before[p] ?? 0) + (lost[p] ?? 0);
    }
    for (const { open, digits, card } of SHAPES) if (open) for (const found of out.matchAll(open)) {
      const from = found.index ?? 0, to = from + (card ? cardLength(found[0]) : found[0].length);
      if (to > from && (digits ? lost[to] : (before[to + 1] ?? 0) - (before[from] ?? 0))) secrets.push([at[from] ?? 0, at[to - 1] ?? 0]);
    }
    /** Where the run of characters without a space at each place ends, found once. @type {Int32Array | null} */
    let runs = null;
    const runEnd = (/** @type {number} */ p) => {
      if (!runs) { runs = new Int32Array(length + 1).fill(length); for (let i = length - 1; i >= 0; i -= 1) runs[i] = /\s/.test(out.charAt(i)) ? i : runs[i + 1] ?? length; }
      return runs[p] ?? length;
    };
    /** @param {string} lead @param {number} leadAt @param {number} p */
    const startsAt = (lead, leadAt, p) => {
      const near = lead + out.slice(p, p + WINDOW);
      for (const { glued, digits, card } of SHAPES) {
        glued.lastIndex = 0;
        const found = glued.exec(near);
        if (!found) continue;
        let to = p + (card ? cardLength(found[0]) : found[0].length) - lead.length;
        if (to <= p || (digits && !lost[to] && /^\w\w/.test(out.slice(to - 1, to + 1)))) continue;
        if (found[0].length === near.length) to = runEnd(to);
        secrets.push([lead ? leadAt : at[p] ?? 0, at[to - 1] ?? 0]);
      }
    };
    for (let p = 0; p < length; p += 1) if (lost[p]) startsAt("", 0, p);
    let p = 0;
    for (const { start, end } of leads) {
      while (p < length && (at[p] ?? 0) < end) p += 1;
      for (let from = Math.max(start + 1, end - 19); from < end; from += 1) startsAt(text.slice(from, end), from, p);
    }
  };
  search({ out: text, at: Int32Array.from({ length: text.length }, (_, i) => i) });
  search(reading(i => kind[i] === KEPT ? text.charAt(i) : " "));
  closed(reading(i => kind[i] === KEPT ? text.charAt(i) : ""), codes);
  // A code cut off before or inside a secret takes characters of it for its own ("ESC[1;31" and "sk-…" read as "ESC[1;31s"): its
  // last one alone, or all after its opening.
  const cut = codes.filter(code => code.cut);
  if (cut.length) {
    const last = new Uint8Array(text.length), all = new Uint8Array(text.length);
    for (const { start, end } of cut) { last[end - 1] = 1; all.fill(1, Math.min(end, start + (text.startsWith("\u001b[", start) ? 2 : 1)), end); }
    for (const own of [last, all]) closed(reading(i => kind[i] === KEPT || own[i] ? text.charAt(i) : ""), codes);
  }
  // A backspace moves back, and what follows is written over: bold and underlined text, and corrections.
  if (text.includes("\b")) {
    /** @type {number[]} */
    let row = [];
    let column = 0;
    for (let i = 0; i < text.length; i += 1) {
      const c = text.charAt(i);
      if (c === "\b") { column = Math.max(0, column - 1); kind[i] = GONE; }
      else if (c === "\n" || c === "\r") { row = []; column = 0; }
      else if (kind[i] === KEPT) { const over = row[column]; if (over !== undefined) kind[over] = GONE; row[column] = i; column += 1; }
    }
    search(reading(i => kind[i] === KEPT ? text.charAt(i) : ""));
  }
  const shown = (/** @type {number} */ i) => kind[i] === KEPT || kind[i] === UNSEEN ? text.charAt(i) : kind[i] === GAP ? " " : "";
  search(reading(shown));
  secrets.sort((a, b) => a[0] - b[0]);
  let out = "", i = 0;
  for (const [from, to] of secrets) {
    if (to < i) continue;
    // One that overlaps the last is the same secret.
    if (from >= i || i === 0) { for (; i < from; i += 1) out += shown(i); out += MASK; }
    i = Math.max(i, to + 1);
  }
  for (; i < text.length; i += 1) out += shown(i);
  return out;
}

// Blocks the app injects into a turn's text: what a command printed, reminders, hook context, environment and instructions files.
const DROPPED_BLOCKS = /<(system-reminder|local-command-stdout|local-command-stderr|bash-stdout|bash-stderr|bash-input|command-stdout|command-stderr|task-notification|user-prompt-submit-hook|environment_context|user_instructions|user_shell_command|turn_aborted|INSTRUCTIONS|ide_selection|ide_opened_file)\b[^>]*>[\s\S]*?<\/\1>/g;
const COMMAND_TAGS = /<(command-name|command-message|command-args)>([\s\S]*?)<\/\1>/g;
/** Turns that are the app's own text rather than the person's: compaction summaries, interruption notes, instructions files, a
 * skill's text when a command loads it, and what OrgSync's own mod adds (the picture, change notes, the steering digest). */
const APP_TURN = /^(This session is being continued from a previous conversation|Caveat: The messages below were generated by the user while running local commands|\[Request interrupted by user|# AGENTS\.md instructions for |<environment_context>|<user_instructions>|Base directory for this skill: |OrgSync picture, as of |OrgSync changes, company data|Changed since your last session, company data)/;

/** A turn's text without injected blocks. @param {string} text */
const ownWords = text => text.replace(DROPPED_BLOCKS, " ").replace(COMMAND_TAGS, (_, tag, inner) => tag === "command-name" ? String(inner).trim() : tag === "command-args" ? ` ${String(inner).trim()}` : "")
  .replace(/<[a-z_-]+-(stdout|stderr|output|result)>[\s\S]*$/i, " ").trim();
/** The most characters read of one turn's own words, and of the turns one capture reads. */
export const READ_LIMITS = Object.freeze({ turn: 200_000, capture: 1_000_000 });
/** Own words without terminal codes or secrets, or nothing when they are the app's. @param {string} own */
const cleaned = own => {
  // Blocks went first, so that a secret beside one never takes its tag along; and once more for a tag that a code stood in.
  const kept = CONTROL.test(own) ? ownWords(stripTerminal(own)) : stripTerminal(own);
  return APP_TURN.test(kept) ? "" : maskSecrets(kept);
};
/** A turn's own words, with injected blocks and secrets removed. One longer than the limit is left out whole. @param {string} text */
export function turnText(text) {
  if (text.length > READ_LIMITS.capture) return "";
  const own = ownWords(text);
  return own.length > READ_LIMITS.turn ? "" : cleaned(own);
}
/** What the person said in a turn, for their words about the record only: heard in a turn too long to capture too, and never sent. @param {string} text */
export function spokenText(text) {
  const own = ownWords(text);
  return own.length <= READ_LIMITS.turn ? cleaned(own) : APP_TURN.test(own) ? "" : own;
}

/** @param {"user" | "assistant"} role @param {string} text @param {readonly string[]} tools */
const line = (role, text, tools) => `${role === "user" ? "Person" : "Assistant"}: ${[text, ...tools.map(name => `[tool: ${name}]`)].filter(Boolean).join(" ")}`;
/** A tool's name as it may be shown: letters, digits and a few separators, at most 80 characters. @param {unknown} name */
const toolName = name => typeof name === "string" && /^[A-Za-z0-9_.:-]{1,80}$/.test(name) ? name : "tool";

/** @typedef {{ role?: unknown, text?: unknown, toolUses?: unknown, toolResults?: unknown }} SessionMessage */

/**
 * The Claude Code mod's `$.session.messages()` entries as an extractor may read them: each person and assistant turn's text, tool
 * names only. `toolUses` inputs and results and every `toolResults` entry are never read. Past the limit the oldest turns are left out,
 * half of it at a time, so that the text keeps its beginning, and the mod its mark, from one capture to the next.
 * @param {readonly SessionMessage[]} messages @returns {{ text: string, turns: number }}
 */
export function redactMessages(messages) {
  /** @type {string[]} */
  const lines = [];
  const sizes = messages.map(message => message !== null && typeof message === "object" && typeof message.text === "string" ? message.text.length : 0);
  let first = 0, size = 0;
  sizes.forEach((own, index) => {
    if (own > READ_LIMITS.capture) return;
    size += own;
    if (size > READ_LIMITS.capture) while (size > READ_LIMITS.capture / 2 && first < index) { const left = sizes[first] ?? 0; if (left <= READ_LIMITS.capture) size -= left; first += 1; }
  });
  for (const message of messages.slice(first)) {
    if (message === null || typeof message !== "object" || (message.role !== "user" && message.role !== "assistant")) continue;
    const text = typeof message.text === "string" ? turnText(message.text) : "";
    const tools = message.role === "assistant" && Array.isArray(message.toolUses)
      ? message.toolUses.map(use => toolName(use !== null && typeof use === "object" ? /** @type {Record<string, unknown>} */ (use).tool : null)) : [];
    if (text || tools.length) lines.push(line(message.role, text, tools));
  }
  return { text: lines.join("\n\n"), turns: lines.length };
}

/** @param {unknown} value @returns {Record<string, unknown> | null} */
const object = value => value !== null && typeof value === "object" && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : null;

/** @typedef {{ text: string, format: string, nextOffset: number } | { text: null, format: null }} Redacted */
const UNKNOWN = Object.freeze({ text: null, format: null });

/**
 * Complete lines at or after a UTF-8 byte offset, each with the offset just past it. A last line without its newline is still
 * being written and waits for the next run.
 * @param {string} text @param {number} fromOffset
 */
function linesFrom(text, fromOffset) {
  /** @type {{ value: Record<string, unknown> | null, end: number }[]} */
  const lines = [];
  let offset = 0, start = 0;
  for (let newline = text.indexOf("\n"); newline >= 0; newline = text.indexOf("\n", start)) {
    const raw = text.slice(start, newline), end = offset + utf8Length(raw) + 1;
    if (offset >= fromOffset && raw.trim()) {
      /** @type {Record<string, unknown> | null} */
      let value = null;
      try { value = object(JSON.parse(raw)); } catch { value = null; }
      lines.push({ value, end });
    }
    offset = end; start = newline + 1;
  }
  return { lines, end: Math.max(offset, fromOffset) };
}

const CLAUDE_CODE_TYPES = new Set(["user", "assistant", "system", "summary", "attachment", "file-history-snapshot", "queue-operation", "progress", "custom-title"]);
const CODEX_TYPES = new Set(["session_meta", "response_item", "event_msg", "turn_context", "compacted"]);

/**
 * A Claude Code session file (JSONL) from a byte offset: person and assistant text blocks only. Tool results, thinking, images,
 * documents, attachments, `toolUseResult`, `mcpMeta` and every `_meta` are never read, nor are meta, compaction and subagent turns.
 * @param {string} text @param {number} [fromOffset] @returns {Redacted}
 */
export function redactClaudeCodeJsonl(text, fromOffset = 0) {
  const { lines, end } = linesFrom(text, fromOffset);
  /** @type {string[]} */
  const out = [];
  let known = lines.length === 0;
  for (const { value } of lines) {
    if (!value || typeof value.type !== "string" || CODEX_TYPES.has(value.type)) return UNKNOWN;
    if (!CLAUDE_CODE_TYPES.has(value.type)) continue;
    known = true;
    if (value.type !== "user" && value.type !== "assistant") continue;
    const message = object(value.message);
    if (!message || message.role !== value.type || (typeof message.content !== "string" && !Array.isArray(message.content))) return UNKNOWN;
    if (value.isMeta === true || value.isCompactSummary === true || value.isSidechain === true || value.isVisibleInTranscriptOnly === true) continue;
    /** @type {string[]} */
    const texts = [], tools = [];
    if (typeof message.content === "string") texts.push(message.content);
    else for (const block of message.content) {
      const part = object(block);
      if (part?.type === "text" && typeof part.text === "string") texts.push(part.text);
      else if (part?.type === "tool_use" && value.type === "assistant") tools.push(toolName(part.name));
    }
    const kept = turnText(texts.join("\n"));
    if (kept || tools.length) out.push(line(value.type, kept, tools));
  }
  return known ? { text: out.join("\n\n"), format: "claude_code_jsonl", nextOffset: end } : UNKNOWN;
}

/**
 * A Codex rollout file (JSONL) from a byte offset: `response_item` messages of the person (`input_text`) and the assistant
 * (`output_text`) only. Reasoning, function and tool calls and their outputs, event messages, environment context and
 * instructions are never read; a call's name may stay.
 * @param {string} text @param {number} [fromOffset] @returns {Redacted}
 */
export function redactCodexJsonl(text, fromOffset = 0) {
  const { lines, end } = linesFrom(text, fromOffset);
  /** @type {string[]} */
  const out = [];
  let known = lines.length === 0;
  for (const { value } of lines) {
    if (!value || typeof value.type !== "string" || value.type === "user" || value.type === "assistant") return UNKNOWN;
    if (!CODEX_TYPES.has(value.type)) continue;
    known = true;
    if (value.type !== "response_item") continue;
    const payload = object(value.payload);
    if (!payload || typeof payload.type !== "string") return UNKNOWN;
    if (payload.type === "function_call" || payload.type === "custom_tool_call" || payload.type === "local_shell_call" || payload.type === "web_search_call") {
      const previous = out.at(-1);
      const name = `[tool: ${toolName(payload.type === "local_shell_call" ? "shell" : payload.type === "web_search_call" ? "web_search" : payload.name)}]`;
      if (previous?.startsWith("Assistant: ")) out[out.length - 1] = `${previous} ${name}`;
      else out.push(`Assistant: ${name}`);
      continue;
    }
    if (payload.type !== "message") continue;
    if (payload.role !== "user" && payload.role !== "assistant") continue;
    if (!Array.isArray(payload.content)) return UNKNOWN;
    const wanted = payload.role === "user" ? "input_text" : "output_text";
    const texts = payload.content.map(object).filter(part => part?.type === wanted && typeof part.text === "string").map(part => String(part?.text));
    const kept = turnText(texts.join("\n"));
    if (kept) out.push(line(payload.role, kept, []));
  }
  return known ? { text: out.join("\n\n"), format: "codex_rollout_jsonl", nextOffset: end } : UNKNOWN;
}
