import { describe, expect, it } from "vitest";

import { sourceOrder } from "../../data/order";

import {
  DEFAULT_SCENARIO_ID,
  getDemoScenario,
} from "../../data/scenarios";

import { calculateOrderSummary } from "./calculations";

describe("demo scenarios", () => {
  it("uses the original order by default", () => {
    const { order } = getDemoScenario(
      DEFAULT_SCENARIO_ID,
    );

    expect(order.number).toBe("853933");
    expect(order).toEqual(sourceOrder);
    expect(order.paymentStatus).toBe("unpaid");
  });

  it("shows a received order without matched items", () => {
    const { order } = getDemoScenario("received");
    const summary = calculateOrderSummary(order.items);

    expect(summary.totalCount).toBe(10);
    expect(summary.matchedCount).toBe(0);
    expect(summary.totalKopecks).toBe(0);
    expect(order.invoice).toBeNull();
    expect(order.paymentStatus).toBe("not_invoiced");
  });

  it("shows an intermediate matching scenario", () => {
    const { order } = getDemoScenario("matching");
    const summary = calculateOrderSummary(order.items);

    expect(summary.matchedCount).toBe(5);
    expect(summary.pendingCount).toBe(5);
    expect(summary.totalKopecks).toBe(6061400);
    expect(order.invoice).toBeNull();
  });

  it("includes only the nine matched items in the invoice", () => {
    const { order } = getDemoScenario("original");

    expect(order.invoice?.itemIds).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9,
    ]);

    expect(order.invoice?.totalKopecks).toBe(13178600);
  });

  it("preserves the original order data", () => {
    getDemoScenario("received");
    getDemoScenario("matching");

    const summary = calculateOrderSummary(
      sourceOrder.items,
    );

    expect(summary.matchedCount).toBe(9);
    expect(summary.pendingCount).toBe(1);
    expect(summary.totalKopecks).toBe(13178600);
  });
});