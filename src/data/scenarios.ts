import type {
  Order,
  OrderStatus,
} from "../domain/order/types";

import {
  sourceOrder,
  toPendingItem,
} from "./order";

export type DemoScenarioId =
  | "received"
  | "matching"
  | "original";

export interface DemoScenario {
  id: DemoScenarioId;
  label: string;
  description: string;
  order: Order;
}

function createEarlierOrder(
  processingStatus: OrderStatus,
  matchedCount: number,
): Order {
  return {
    ...sourceOrder,

    processingStatus,
    paymentStatus: "not_invoiced",
    invoice: null,

    items: sourceOrder.items.map((item, index) =>
      index < matchedCount
        ? item
        : toPendingItem(item),
    ),
  };
}

export const DEFAULT_SCENARIO_ID: DemoScenarioId =
  "original";

export const DEMO_SCENARIOS: readonly DemoScenario[] = [
  {
    id: "received",
    label: "Заявка получена",
    description: "Подбор товаров ещё не начался.",
    order: createEarlierOrder("received", 0),
  },
  {
    id: "matching",
    label: "Подбор товаров",
    description: "Подобрано 5 из 10 позиций.",
    order: createEarlierOrder("matching", 5),
  },
  {
    id: "original",
    label: "Частичное предложение",
    description: "Оригинальные данные задания.",
    order: sourceOrder,
  },
];

export function getDemoScenario(
  id: DemoScenarioId,
): DemoScenario {
  const scenario = DEMO_SCENARIOS.find(
    (item) => item.id === id,
  );

  if (!scenario) {
    throw new Error(`Неизвестный сценарий: ${id}`);
  }

  return scenario;
}