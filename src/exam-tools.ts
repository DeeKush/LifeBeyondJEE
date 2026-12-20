export const subjects = ["Physics", "Chemistry", "Mathematics"] as const;

export type Responses = { correct: number; wrong: number };

export function jeeMarks(responses: Responses[]) {
  if (responses.length !== subjects.length)
    throw Error("Enter all three subjects.");
  const scores = responses.map(({ correct, wrong }) => {
    if (
      ![correct, wrong].every((n) => Number.isInteger(n) && n >= 0) ||
      correct + wrong > 25
    )
      throw Error(
        "Each subject allows up to 25 answers. Enter whole, nonnegative counts.",
      );
    return { marks: 4 * correct - wrong, unattempted: 25 - correct - wrong };
  });
  return { scores, total: scores.reduce((sum, score) => sum + score.marks, 0) };
}

export type PercentMode = "marks" | "of" | "change" | "target";
export function percentage(mode: PercentMode, a: number, b: number) {
  if (![a, b].every(Number.isFinite)) throw Error("Enter both numbers.");
  if (mode === "marks" && (a < 0 || b <= 0 || a > b))
    throw Error("Enter marks between zero and the maximum, above zero.");
  if (mode === "change" && a === 0)
    throw Error(
      "Percentage change is undefined when the original value is zero.",
    );
  if (mode === "target" && (a < 0 || a > 100 || b <= 0))
    throw Error("Enter a target from 0 to 100 and a positive maximum.");
  if (mode === "marks") return (a / b) * 100;
  if (mode === "change") return ((b - a) / Math.abs(a)) * 100;
  return (a / 100) * b;
}
