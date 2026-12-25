import type {
  OrderSummary as OrderSummaryData,
} from "../../domain/order/types";

import { formatMoney } from "../../utils/formatters";

interface OrderSummaryProps {
  summary: OrderSummaryData;
}

export function OrderSummary({
  summary,
}: OrderSummaryProps) {
  return (
    <section
      className="panel order-summary"
      aria-labelledby="summary-heading"
    >
      <h2 id="summary-heading">Стоимость заявки</h2>

    <div
    className={`summary-amount ${
        summary.matchedCount === 0
        ? "summary-amount--pending"
        : ""
    }`}
    >
    {summary.matchedCount > 0
        ? formatMoney(summary.totalKopecks)
        : "Ещё не рассчитана"}
    </div>

    <p className="muted">
    {summary.matchedCount === 0
        ? "Стоимость появится после подбора первых товаров."
        : summary.isPreliminary
        ? "Предварительная стоимость"
        : "Стоимость подобранных товаров"}
    </p>

      <div className="summary-progress">
        <div className="summary-progress__label">
          <span>Подобрано позиций</span>

          <strong>
            {summary.matchedCount} из {summary.totalCount}
          </strong>
        </div>

        <progress
          className="matching-progress"
          value={summary.progress}
          max={100}
          aria-label="Прогресс подбора товаров"
        />

        <div className="summary-progress__label muted">
          <span>Прогресс подбора</span>
          <span>{summary.progress}%</span>
        </div>
      </div>

      {summary.isPreliminary && (
        <div className="summary-note">
          Ожидают подбора: {summary.pendingCount}.
          Итоговая стоимость может измениться.
        </div>
      )}
    </section>
  );
}