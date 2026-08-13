/** ₹ with Indian digit grouping — ₹1,24,000, not ₹124,000. */
export function inr(value: number): string {
  return "₹" + value.toLocaleString("en-IN");
}

/** Whole nights between two yyyy-mm-dd strings, floored at 1. */
export function daysBetween(start: string, end: string): number {
  const ms = new Date(end).getTime() - new Date(start).getTime();
  const days = Math.round(ms / 86_400_000);
  return Number.isFinite(days) && days > 0 ? days : 1;
}
