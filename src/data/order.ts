import rawOrder from "./order.json";

import type {
  Order,
  OrderItem,
  OrderItemBase,
  PendingItem,
} from "../domain/order/types";

import {
  calculateLineTotal,
  calculateOrderSummary,
} from "../domain/order/calculations";

type RawItem = (typeof rawOrder.items)[number];

export function toPendingItem(
  item: OrderItemBase,
): PendingItem {
  return {
    id: item.id,
    clientName: item.clientName,
    quantity: item.quantity,
    unit: item.unit,
    status: "pending",
    supplierName: null,
    supplierSku: null,
    unitPriceKopecks: null,
    lineTotalKopecks: null,
    shippingEta: null,
  };
}

function normalizeItem(item: RawItem): OrderItem {
  if (
    !Number.isSafeInteger(item.quantity) ||
    item.quantity <= 0
  ) {
    throw new Error(
      `Некорректное количество позиции ${item.id}`,
    );
  }

  if (item.status === "pending") {
    if (
      item.supplierName !== null ||
      item.supplierSku !== null ||
      item.unitPriceKopecks !== null ||
      item.lineTotalKopecks !== null ||
      item.shippingEta !== null
    ) {
      throw new Error(
        `Некорректные данные неподобранной позиции ${item.id}`,
      );
    }

    return toPendingItem(item);
  }

  if (
    item.status !== "matched" ||
    item.supplierName === null ||
    item.supplierSku === null ||
    item.unitPriceKopecks === null ||
    item.lineTotalKopecks === null
  ) {
    throw new Error(
      `Некорректные данные позиции ${item.id}`,
    );
  }

  if (
    !Number.isSafeInteger(item.unitPriceKopecks) ||
    item.unitPriceKopecks < 0
  ) {
    throw new Error(
      `Некорректная цена позиции ${item.id}`,
    );
  }

  const matchedItem: OrderItem = {
    ...item,
    status: "matched",
    supplierName: item.supplierName,
    supplierSku: item.supplierSku,
    unitPriceKopecks: item.unitPriceKopecks,
    lineTotalKopecks: item.lineTotalKopecks,
  };

  if (
    calculateLineTotal(matchedItem) !==
    matchedItem.lineTotalKopecks
  ) {
    throw new Error(
      `Некорректная сумма позиции ${item.id}`,
    );
  }

  return matchedItem;
}

const items = rawOrder.items.map(normalizeItem);
const summary = calculateOrderSummary(items);

if (
  rawOrder.currency !== "RUB" ||
  rawOrder.paymentStatus !== "unpaid"
) {
  throw new Error("Некорректные данные учебной заявки");
}

if (
  summary.totalCount !== rawOrder.totalCount ||
  summary.matchedCount !== rawOrder.processedCount ||
  summary.totalKopecks !== rawOrder.totalKopecks
) {
  throw new Error(
    "Расчётные данные не совпадают с исходной заявкой",
  );
}

export const sourceOrder: Order = {
  number: rawOrder.number,
  currency: rawOrder.currency,
  processingStatus: "partially_matched",
  paymentStatus: rawOrder.paymentStatus,
  payer: rawOrder.payer,
  items,

  invoice: {
    ...rawOrder.invoice,

    itemIds: items
      .filter((item) => item.status === "matched")
      .map((item) => item.id),

    totalKopecks: summary.totalKopecks,
  },
};