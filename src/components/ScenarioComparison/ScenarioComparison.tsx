// src/components/ScenarioComparison/ScenarioComparison.tsx
import { useBudgetStore } from '../../store/budgetStore';
import { RiskGauge } from '../StressTest/RiskGauge';
import './ScenarioComparison.css';

export const ScenarioComparison = () => {
    const { scenarios, loadScenario, deleteScenario, renameScenario, currentScenarioId } = useBudgetStore();

    if (scenarios.length === 0) {
        return (
            <div className="scenario-empty">
                <p>No scenarios saved yet. Use "Save Scenario" to begin.</p>
            </div>
        );
    }

    return (
        <div className="scenario-comparison">
            <h3>Compare Scenarios</h3>
            <div className="scenario-grid">
                {scenarios.slice(0, 3).map((scenario) => {
                    const isActive = currentScenarioId === scenario.id;
                    return (
                        <div key={scenario.id} className={`scenario-card ${isActive ? 'active' : ''}`}>
                            <div className="card-header">
                                <input
                                    type="text"
                                    value={scenario.name}
                                    onChange={(e) => renameScenario(scenario.id, e.target.value)}
                                    className="scenario-name"
                                />
                                <button
                                    className="delete-btn"
                                    onClick={() => deleteScenario(scenario.id)}
                                    title="Delete"
                                >
                                    ×
                                </button>
                            </div>
                            <div className="card-gauge">
                                <RiskGauge scenario={scenario} />
                            </div>
                            <div className="card-stats">
                                <p><strong>Guests:</strong> {scenario.guests}</p>
                                <p><strong>Total:</strong> KSh {scenario.expenses.reduce((s, e) => s + e.quote, 0).toLocaleString()}</p>
                                <p><strong>Saved:</strong> {scenario.timestamp}</p>
                            </div>
                            <button
                                className="load-btn"
                                onClick={() => loadScenario(scenario.id)}
                                disabled={isActive}
                            >
                                {isActive ? 'Active' : 'Load'}
                            </button>
                        </div>
                    );
                })}
            </div>
            <div className="envelope-diff">
                {scenario.envelopes.map(e => (
                    <p key={e.category}>{e.category}: Alloc {e.allocated}, Spent {e.spent}</p>
                ))}
            </div>
        </div>
    );
};