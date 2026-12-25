import type {
  OrderItem,
  OrderSummary,
} from "./types";

export function calculateLineTotal(
  item: OrderItem,
): number | null {
  if (item.status === "pending") {
    return null;
  }

  return item.quantity * item.unitPriceKopecks;
}

export function calculateOrderSummary(
  items: readonly OrderItem[],
): OrderSummary {
  const totalCount = items.length;

  const matchedCount = items.filter(
    (item) => item.status === "matched",
  ).length;

  const pendingCount = totalCount - matchedCount;

  const totalKopecks = items.reduce(
    (total, item) =>
      total + (calculateLineTotal(item) ?? 0),
    0,
  );

  const progress =
    totalCount === 0
      ? 0
      : Math.round((matchedCount / totalCount) * 100);

  return {
    totalCount,
    matchedCount,
    pendingCount,
    totalKopecks,
    progress,
    isPreliminary: pendingCount > 0,
  };
}