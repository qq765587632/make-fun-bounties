import { readFileSync } from "node:fs";

const text = readFileSync(process.argv[2], "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();

const open = { "(": ")", "[": "]", "{": "}" };
const close = new Set([")", "]", "}"]);
const out = [];

for (const line of lines) {
  const stack = [];
  let ok = true;
  for (const ch of line) {
    if (open[ch]) stack.push(open[ch]);
    else if (close.has(ch)) {
      if (stack.pop() !== ch) { ok = false; break; }
    }
  }
  out.push(ok && stack.length === 0 ? "true" : "false");
}

process.stdout.write(out.join("\n") + (out.length ? "\n" : ""));
