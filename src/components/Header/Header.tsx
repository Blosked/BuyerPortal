import { Package } from "lucide-react";

import type { DemoScenarioId } from "../../data/scenarios";

import { DemoControls } from "../DemoControls/DemoControls";

interface HeaderProps {
  scenario: DemoScenarioId;
  onScenarioChange: (value: DemoScenarioId) => void;
}

export function Header({
  scenario,
  onScenarioChange,
}: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="brand">
          <div className="brand__logo">
            <Package size={23} strokeWidth={2} />
          </div>

          <div>
            <div className="brand__name">BuyerPortal</div>
            <div className="brand__caption">
              Кабинет покупателя
            </div>
          </div>
        </div>

        <DemoControls
          value={scenario}
          onChange={onScenarioChange}
        />
      </div>
    </header>
  );
}