export function convertQuantity(
  amount: number,
  from: string,
  to: string,
): number {
  if (from === to) return amount;
  if (from === "kg" && to === "g") return amount * 1000;
  if (from === "g" && to === "kg") return amount / 1000;
  return Number.POSITIVE_INFINITY;
}
