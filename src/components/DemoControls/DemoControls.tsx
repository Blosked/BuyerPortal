import { Select } from "antd";

import {
  DEMO_SCENARIOS,
  type DemoScenarioId,
} from "../../data/scenarios";

interface DemoControlsProps {
  value: DemoScenarioId;
  onChange: (value: DemoScenarioId) => void;
}

export function DemoControls({
  value,
  onChange,
}: DemoControlsProps) {
  return (
    <div className="demo-controls">
      <label htmlFor="demo-scenario">
        Демонстрационный режим
      </label>

      <Select<DemoScenarioId>
        id="demo-scenario"
        className="demo-select"
        value={value}
        onChange={onChange}
        options={DEMO_SCENARIOS.map((scenario) => ({
          value: scenario.id,
          label: scenario.label,
        }))}
      />
    </div>
  );
}