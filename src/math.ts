export const money = (v: number) =>
  "₹" + v.toLocaleString("en-IN", { maximumFractionDigits: 2 });
export function calculate(fee: boolean, fixed: boolean, a: number, b: number) {
  if (
    ![a, b].every(
      (n) => Number.isFinite(n) && n >= 0 && n <= Number.MAX_SAFE_INTEGER,
    )
  )
    throw Error("Enter two valid, non-negative numbers.");
  if (!fee) {
    if (b === 0 || a > b)
      throw Error(
        "Total marks must be positive and at least equal to marks obtained.",
      );
    return ((100 * a) / b).toFixed(2) + "%";
  }
  if (b > (fixed ? a : 100))
    throw Error(
      fixed
        ? "Discount cannot exceed the fee."
        : "Use a percentage from 0 to 100.",
    );
  const saved = Math.round((fixed ? b : (a * b) / 100) * 100) / 100;
  return (
    money(saved) + " saved · " + money(Math.max(0, a - saved)) + " payable"
  );
}
