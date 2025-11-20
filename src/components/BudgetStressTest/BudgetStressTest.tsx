// src/components/BudgetStressTest/BudgetStressTest.tsx
import { RiskGauge } from '../StressTest/RiskGauge';
import { EnvelopeAdjustPanel } from '../StressTest/EnvelopeAdjustPanel';
import { ScenarioPanel } from './ScenarioPanel';
// import { ExportButton } from '../StressTest/ExportButton';
import './BudgetStressTest.css';
import { ScenarioComparison } from '../ScenarioComparison/ScenarioComparison';

export const BudgetStressTest = () => {
    return (
        <div className="stress-test">
            <RiskGauge />

            <EnvelopeAdjustPanel />

            <ScenarioPanel />
            <ScenarioComparison />

            {/* <ExportButton /> */}
        </div>
    );
};