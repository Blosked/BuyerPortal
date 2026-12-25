import { describe, expect, it } from "vitest";

import { sourceOrder } from "../../data/order";

import {
  calculateLineTotal,
  calculateOrderSummary,
} from "./calculations";

describe("calculateLineTotal", () => {
  it("calculates the price of a matched item", () => {
    const item = sourceOrder.items.find(
      (item) => item.id === 1,
    )!;

    expect(calculateLineTotal(item)).toBe(1630400);
  });

  it("returns null for a pending item", () => {
    const item = sourceOrder.items.find(
      (item) => item.id === 10,
    )!;

    expect(calculateLineTotal(item)).toBeNull();
  });
});

describe("calculateOrderSummary", () => {
  it("calculates the total from the original dataset", () => {
    const summary = calculateOrderSummary(
      sourceOrder.items,
    );

    expect(summary.totalKopecks).toBe(13178600);
    expect(summary.totalCount).toBe(10);
    expect(summary.matchedCount).toBe(9);
    expect(summary.pendingCount).toBe(1);
    expect(summary.progress).toBe(90);
    expect(summary.isPreliminary).toBe(true);
  });

  it("handles an empty order", () => {
    expect(calculateOrderSummary([])).toEqual({
      totalCount: 0,
      matchedCount: 0,
      pendingCount: 0,
      totalKopecks: 0,
      progress: 0,
      isPreliminary: false,
    });
  });
});