// src/components/BudgetStressTest/RiskGauge.tsx
import { useBudgetStore } from '../../store/budgetStore';
import { type Scenario } from '../../store/budgetStore';
import './RiskGauge.css';

interface RiskGaugeProps {
    scenario?: Scenario;
}

export const RiskGauge = ({ scenario }: RiskGaugeProps) => {
    const { expenses, totalBudget } = useBudgetStore();
    const data = scenario || { expenses, guests: 0 };
    const total = data.expenses.reduce((s, e) => s + e.quote, 0);
    const risk = Math.min(100, (total / totalBudget) * 100);

    return (
        <div className="risk-gauge">
            <div className="gauge">
                <div className="fill" style={{
                    height: `${risk}%`,
                    background: risk > 90 ? '#e63946' : risk > 70 ? '#f4a261' : '#2a9d8f'
                }} />
                <div className="value">{risk.toFixed(0)}%</div>
            </div>
            <div className="label">
                <p>KSh {total.toLocaleString()}</p>
            </div>
        </div>
    );
};