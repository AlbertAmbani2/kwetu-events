// src/components/BudgetStressTest/RiskGauge.tsx
import { useBudgetStore } from '../../store/budgetStore';
import { type Scenario } from '../../store/budgetStore';
import './RiskGauge.css';

interface RiskGaugeProps {
    scenario?: Scenario;
}

export const RiskGauge = ({ scenario }: RiskGaugeProps) => {
    const { envelopes, totalBudget } = useBudgetStore();
    const data = scenario || { envelopes };
    const total = data.envelopes.reduce((s, e) => s + e.spent, 0);
    const risk = Math.min(100, (total / totalBudget) * 100);

    return (
        <div className="risk-gauge">
            {/* Existing gauge */}
            <div className="envelope-breakdown">
                {data.envelopes.map(e => (
                    <div key={e.category}>
                        {e.category}: {((e.spent / e.allocated) * 100).toFixed(0)}% used
                    </div>
                ))}
            </div>
        </div>
    );
};