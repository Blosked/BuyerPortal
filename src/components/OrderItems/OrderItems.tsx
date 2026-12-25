import { useState } from "react";

import type {
  OrderItem,
} from "../../domain/order/types";

import {
  calculateLineTotal,
} from "../../domain/order/calculations";

import { formatMoney } from "../../utils/formatters";

type ItemFilter = "all" | "matched" | "pending";

interface OrderItemsProps {
  items: readonly OrderItem[];
}

function ItemBadge({ item }: { item: OrderItem }) {
  const matched = item.status === "matched";

  return (
    <span
      className={`status-badge status-badge--${
        matched ? "success" : "warning"
      }`}
    >
      {matched ? "Подобран" : "Ожидает подбора"}
    </span>
  );
}

function ItemOffer({ item }: { item: OrderItem }) {
  return (
    <div className="item-offer">
      <ItemBadge item={item} />

      {item.status === "matched" ? (
        <>
          <strong>{item.supplierName}</strong>

          <span className="muted item-sku">
            Артикул: {item.supplierSku}
          </span>
        </>
      ) : (
        <span className="muted">
          Предложение ещё не сформировано
        </span>
      )}
    </div>
  );
}

function ItemCard({ item }: { item: OrderItem }) {
  return (
    <article
      className={`item-card ${
        item.status === "pending"
          ? "item-card--pending"
          : ""
      }`}
    >
      <div className="item-card__request">
        <span className="muted">
          Позиция № {item.id} · По вашей заявке
        </span>

        <h3>{item.clientName}</h3>
      </div>

      <div className="item-card__offer">
        <span className="muted">
          Предложение поставщика
        </span>

        <ItemOffer item={item} />
      </div>

      <dl className="item-card__metrics">
        <div>
          <dt>Количество</dt>
          <dd>
            {item.quantity} {item.unit}
          </dd>
        </div>

        <div>
          <dt>Цена за ед.</dt>
          <dd>{formatMoney(item.unitPriceKopecks)}</dd>
        </div>

        <div>
          <dt>Сумма</dt>
          <dd>{formatMoney(calculateLineTotal(item))}</dd>
        </div>
      </dl>

      <div className="item-card__shipping">
        <span className="muted">Срок отгрузки</span>
        <p>{item.shippingEta ?? "Уточняется"}</p>
      </div>
    </article>
  );
}

export function OrderItems({
  items,
}: OrderItemsProps) {
  const [filter, setFilter] =
    useState<ItemFilter>("all");

  const matchedCount = items.filter(
    (item) => item.status === "matched",
  ).length;

  const pendingCount = items.length - matchedCount;

  const filterOptions: {
    value: ItemFilter;
    label: string;
    count: number;
  }[] = [
    {
      value: "all",
      label: "Все",
      count: items.length,
    },
    {
      value: "matched",
      label: "Подобраны",
      count: matchedCount,
    },
    {
      value: "pending",
      label: "Ожидают подбора",
      count: pendingCount,
    },
  ];

  const visibleItems = items.filter(
    (item) => filter === "all" || item.status === filter,
  );

  return (
    <section
      className="panel order-items"
      aria-labelledby="items-heading"
    >
      <div className="section-heading items-heading">
        <h2 id="items-heading">Товарные позиции</h2>

        <span className="muted">
          Всего: {items.length}
        </span>
      </div>

      <div className="items-filter-bar">
  <span className="items-filter-label">
    Показать позиции:
  </span>

    <div
        className="items-filters"
        role="group"
        aria-label="Фильтр товарных позиций"
    >
        {filterOptions.map((option) => (
        <button
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            className={`filter-button ${
            filter === option.value
                ? "filter-button--active"
                : ""
            }`}
            onClick={() => setFilter(option.value)}
        >
            {option.label}

            <span className="filter-count">
            {option.count}
            </span>
        </button>
        ))}
    </div>

    <span className="items-filter-result" role="status">
        Показано {visibleItems.length} из {items.length}
    </span>
    </div>

      {visibleItems.length === 0 ? (
        <div className="items-empty">
          Нет позиций с выбранным статусом
        </div>
      ) : (
        <>
          <div className="items-table-wrap">
            <table className="items-table">
              <colgroup>
                <col className="column-number" />
                <col className="column-client" />
                <col className="column-supplier" />
                <col className="column-quantity" />
                <col className="column-price" />
                <col className="column-total" />
                <col className="column-shipping" />
              </colgroup>

              <thead>
                <tr>
                  <th scope="col">№</th>
                  <th scope="col">По вашей заявке</th>
                  <th scope="col">
                    Предложение поставщика
                  </th>
                  <th scope="col">Кол-во</th>
                  <th scope="col">Цена за ед.</th>
                  <th scope="col">Сумма</th>
                  <th scope="col">Срок отгрузки</th>
                </tr>
              </thead>

              <tbody>
                {visibleItems.map((item) => (
                  <tr
                    key={item.id}
                    className={
                      item.status === "pending"
                        ? "pending-row"
                        : undefined
                    }
                  >
                    <td className="muted">
                      {item.id}
                    </td>

                    <td className="client-item">
                      {item.clientName}
                    </td>

                    <td>
                      <ItemOffer item={item} />
                    </td>

                    <td className="numeric-cell">
                      {item.quantity} {item.unit}
                    </td>

                    <td className="numeric-cell">
                      {formatMoney(item.unitPriceKopecks)}
                    </td>

                    <td className="numeric-cell line-total">
                      {formatMoney(
                        calculateLineTotal(item),
                      )}
                    </td>

                    <td>
                      {item.shippingEta ?? "Уточняется"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="items-cards">
            {visibleItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {pendingCount > 0 && (
        <div className="items-note">
          Позиции, ожидающие подбора, не включены
          в текущий итог. Цена и срок отгрузки
          будут известны после подбора.
        </div>
      )}
    </section>
  );
}