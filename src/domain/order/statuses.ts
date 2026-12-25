import type {
  Order,
  OrderStatus,
  PaymentStatus,
} from "./types";

export interface OrderStage {
  status: OrderStatus;
  label: string;
  description: string;
  nextStep: string;
}

export const ORDER_STAGES: readonly OrderStage[] = [
  {
    status: "received",
    label: "Заявка получена",
    description:
      "Мы получили список необходимых вам товаров.",
    nextStep: "Начнём подбор товаров у поставщиков.",
  },
  {
    status: "matching",
    label: "Подбираем товары",
    description:
      "Проверяем предложения поставщиков, цены и сроки отгрузки.",
    nextStep: "Подготовим предложение по подобранным позициям.",
  },
  {
    status: "partially_matched",
    label: "Частичное предложение готово",
    description:
      "Часть товаров подобрана. Продолжаем обработку оставшихся позиций.",
    nextStep: "Завершим подбор оставшихся товаров.",
  },
  {
    status: "matched",
    label: "Подбор завершён",
    description:
      "Все запрошенные товары подобраны.",
    nextStep: "Подготовим или обновим счёт.",
  },
];

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  not_invoiced: "Счёт не выставлен",
  unpaid: "Не оплачено",
  paid: "Оплачено",
};

export function getOrderStage(
  status: OrderStatus,
): OrderStage {
  const stage = ORDER_STAGES.find(
    (item) => item.status === status,
  );

  if (!stage) {
    throw new Error(`Неизвестный статус заявки: ${status}`);
  }

  return stage;
}

export function getOrderStageIndex(
  status: OrderStatus,
): number {
  return ORDER_STAGES.findIndex(
    (stage) => stage.status === status,
  );
}

export function getBuyerAction(order: Order): string {
  if (!order.invoice) {
    return "На данном этапе от вас не требуется действий.";
  }

  if (order.paymentStatus === "paid") {
    return "Оплата счёта получена.";
  }

  if (order.invoice.isTraining) {
    return "Скачайте учебный счёт и ознакомьтесь с ним. Оплачивать его не нужно.";
  }

  return "Скачайте счёт и ознакомьтесь с условиями оплаты.";
}