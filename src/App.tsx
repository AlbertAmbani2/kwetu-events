// src/App.tsx
import { BudgetStressTest } from "./components/BudgetStressTest/BudgetStressTest.tsx";
import { DataImport } from './components/DataImport';
import { EnvelopeAdjustPanel } from "./components/StressTest/EnvelopeAdjustPanel.tsx";
import { OptimizationSuggestions } from './components/OptimizationSuggestions';


import './App.css';

function App() {
    return (
        <div className="app">
            <header className="header">
                <h1>Kwetu Events</h1>
                <p>Live Budget Stress Test</p>
            </header>
            <DataImport />
            <EnvelopeAdjustPanel />
            <OptimizationSuggestions />

            <BudgetStressTest />
        </div>
    );
}

export default App;