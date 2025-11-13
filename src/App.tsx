// src/App.tsx
import { BudgetStressTest } from "./components/BudgetStressTest/BudgetStressTest.tsx";

import './App.css';

function App() {
    return (
        <div className="app">
            <header className="header">
                <h1>Kwetu Events</h1>
                <p>Live Budget Stress Test</p>
            </header>

            <BudgetStressTest />
        </div>
    );
}

export default App;