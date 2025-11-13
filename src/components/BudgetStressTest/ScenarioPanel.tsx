// src/components/BudgetStressTest/ScenarioPanel.tsx
import { useBudgetStore } from '../../store/budgetStore';
import './ScenarioPanel.css';


export const ScenarioPanel = () => {
    const { createScenario } = useBudgetStore();

    return (
        <div className="scenario-panel">
            <button className="save-scenario" onClick={createScenario}>
                Save Current Scenario
            </button>
        </div>
    );
};