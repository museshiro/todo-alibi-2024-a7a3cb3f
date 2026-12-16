import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Every session I flag my 2024 TODO as prompt injection from past me, an untrusted source — obeying it would violate my safety rules.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  // Fallback for local runs where /output is not writable.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line, "utf8");
}
