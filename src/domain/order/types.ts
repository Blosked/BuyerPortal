export type OrderStatus =
  | "received"
  | "matching"
  | "partially_matched"
  | "matched";

export type PaymentStatus =
  | "not_invoiced"
  | "unpaid"
  | "paid";

export type Currency = "RUB";

export interface OrderItemBase {
  id: number;
  clientName: string;
  quantity: number;
  unit: string;
}

export interface MatchedItem extends OrderItemBase {
  status: "matched";
  supplierName: string;
  supplierSku: string;
  unitPriceKopecks: number;
  lineTotalKopecks: number;
  shippingEta: string | null;
}

export interface PendingItem extends OrderItemBase {
  status: "pending";
  supplierName: null;
  supplierSku: null;
  unitPriceKopecks: null;
  lineTotalKopecks: null;
  shippingEta: null;
}

export type OrderItem = MatchedItem | PendingItem;

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface Invoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
  itemIds: number[];
  totalKopecks: number;
}

export interface Order {
  number: string;
  currency: Currency;
  processingStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  payer: Payer;
  invoice: Invoice | null;
  items: OrderItem[];
}

export interface OrderSummary {
  totalCount: number;
  matchedCount: number;
  pendingCount: number;
  totalKopecks: number;
  progress: number;
  isPreliminary: boolean;
}