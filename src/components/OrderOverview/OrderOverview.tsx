import {
  ArrowRight,
  Info,
} from "lucide-react";

import type { Order } from "../../domain/order/types";

import {
  getBuyerAction,
  getOrderStage,
} from "../../domain/order/statuses";

import { OrderTimeline } from "../OrderTimeline/OrderTimeline";

interface OrderOverviewProps {
  order: Order;
}

export function OrderOverview({
  order,
}: OrderOverviewProps) {
  const stage = getOrderStage(order.processingStatus);

  return (
    <section
      className="panel order-overview"
      aria-labelledby="processing-heading"
    >
      <div className="section-heading">
        <h2 id="processing-heading">Ход обработки</h2>
      </div>

      <OrderTimeline status={order.processingStatus} />

      <div className="processing-info">
        <Info size={20} />

        <div>
          <h3>{stage.label}</h3>
          <p>{stage.description}</p>
        </div>
      </div>

      <div className="processing-next">
        <ArrowRight size={18} />

        <div>
          <strong>Что дальше</strong>
          <p>{stage.nextStep}</p>
        </div>
      </div>

      <div className="buyer-action">
        <strong>Действия с вашей стороны</strong>
        <p>{getBuyerAction(order)}</p>
      </div>
    </section>
  );
}