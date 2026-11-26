// joke.ts — the single line this entry submits, plus the gate rules it must pass.
// Invented in this session for u-zkhiel-one-line-laugh-off-714618ae.

export const JOKE =
  "My toaster has two settings: bread, and smoke alarm test.";

// The house gate: UTF-8 text, 1 to 200 characters, not only white space,
// exactly one line. Anything outside that never reaches the judge.
export const GATE = { minChars: 1, maxChars: 200 } as const;

export function gateCheck(line: string): string[] {
  const problems: string[] = [];
  if (line.length < GATE.minChars) problems.push("empty");
  if (line.length > GATE.maxChars) problems.push("over 200 chars");
  if (line.trim().length === 0) problems.push("only white space");
  if (line.includes("\n") || line.includes("\r")) problems.push("more than one line");
  return problems;
}

// One cold-read polish pass: no trailing space, no trailing newline in the
// artifact itself, so the byte count is exactly the joke.
export function polish(line: string): string {
  return line.trim();
}
