import { Check } from "lucide-react";

import type { OrderStatus } from "../../domain/order/types";

import {
  getOrderStageIndex,
  ORDER_STAGES,
} from "../../domain/order/statuses";

interface OrderTimelineProps {
  status: OrderStatus;
}

export function OrderTimeline({
  status,
}: OrderTimelineProps) {
  const activeIndex = getOrderStageIndex(status);

  return (
    <ol
      className="order-timeline"
      aria-label="Этапы обработки заявки"
    >
      {ORDER_STAGES.map((stage, index) => {
        const isCompleted = index < activeIndex;
        const isCurrent = index === activeIndex;

        const state = isCompleted
          ? "completed"
          : isCurrent
            ? "current"
            : "pending";

        return (
          <li
            key={stage.status}
            className={`timeline-step timeline-step--${state}`}
            aria-current={isCurrent ? "step" : undefined}
          >
            <div className="timeline-step__marker">
              {isCompleted ? (
                <Check size={18} />
              ) : (
                index + 1
              )}
            </div>

            <div className="timeline-step__content">
              <strong>{stage.label}</strong>

              <span>
                {isCompleted
                  ? "Пройден"
                  : isCurrent
                    ? "Текущий этап"
                    : "Ожидается"}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}