import { useState } from "react";

import { ConfigProvider } from "antd";
import ruRU from "antd/locale/ru_RU";

import { Header } from "../components/Header/Header";
import { OrderOverview } from "../components/OrderOverview/OrderOverview";
import { OrderSummary } from "../components/OrderSummary/OrderSummary";
import { OrderItems } from "../components/OrderItems/OrderItems";
import { InvoiceSection } from "../components/InvoiceSection/InvoiceSection";
import { BuyerDetails } from "../components/BuyerDetails/BuyerDetails";

import {
  DEFAULT_SCENARIO_ID,
  getDemoScenario,
  type DemoScenarioId,
} from "../data/scenarios";

import {
  calculateOrderSummary,
} from "../domain/order/calculations";

import {
  getOrderStage,
} from "../domain/order/statuses";

function App() {
  const [scenarioId, setScenarioId] =
    useState<DemoScenarioId>(DEFAULT_SCENARIO_ID);

  const scenario = getDemoScenario(scenarioId);
  const order = scenario.order;
  const summary = calculateOrderSummary(order.items);
  const stage = getOrderStage(order.processingStatus);

  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          colorPrimary: "#2459d4",
          borderRadius: 8,
          fontFamily:
            'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
      }}
    >
      <Header
        scenario={scenarioId}
        onScenarioChange={setScenarioId}
      />

      <main className="page-shell">
        <div className="page-heading">
          <div>
            <p className="page-heading__eyebrow">
              Кабинет покупателя
            </p>

            <h1>Заявка № {order.number}</h1>

            <p className="muted">
              {order.payer.name}
            </p>
          </div>

          <span className="order-status">
            <span className="order-status__dot" />
            {stage.label}
          </span>
        </div>

        <div className="overview-grid">
          <OrderOverview order={order} />

          <div className="overview-side">
            <OrderSummary summary={summary} />

            <InvoiceSection
              invoice={order.invoice}
              paymentStatus={order.paymentStatus}
            />
          </div>
        </div>

        <OrderItems
          key={scenarioId}
          items={order.items}
        />

        <BuyerDetails payer={order.payer} />

        <footer className="page-footer">
          BuyerPortal · Учебный прототип.
          Все данные вымышлены.
        </footer>
      </main>
    </ConfigProvider>
  );
}

export default App;