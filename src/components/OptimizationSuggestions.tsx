// src/components/OptimizationSuggestions.tsx
import { useEffect, useState } from 'react';
import { useBudgetStore } from '../store/budgetStore';
import './OptimizationSuggestions.css';

export const OptimizationSuggestions = () => {
    const { suggestOptimizations } = useBudgetStore();
    const [sugs, setSugs] = useState<Suggestion[]>([]);

    useEffect(() => {
        const interval = setInterval(() => setSugs(suggestOptimizations()), 5000); // Poll on changes
        return () => clearInterval(interval);
    }, []);

    const applySuggestion = (sug: Suggestion) => {
        // Logic: Reallocate in store
    };

    return (
        <div className="suggestions">
            {sugs.map((s, i) => (
                <div key={i} className="sug-item">
                    <p>Reallocate KSh {s.amount} from {s.from} to {s.to}?</p>
                    <button onClick={() => applySuggestion(s)}>Apply</button>
                    <button>Ignore</button>
                </div>
            ))}
        </div>
    );
};