// src/components/EnvelopeAdjustPanel.tsx
import { useState } from 'react';
import { useBudgetStore } from '../../store/budgetStore';
import './EnvelopeAdjustPanel.css';

export const EnvelopeAdjustPanel = () => {
    const { envelopes, setEnvelopeRules, applyAutoAdjust } = useBudgetStore();
    const [selectedCategory, setSelectedCategory] = useState('');

    const addRule = (category: string) => {
        // Example: Add a default rule; expand for user input
        const newRule: Rule = { trigger: 'guest_increase', reallocateFrom: 'Decor', percent: 15 };
        const currentRules = envelopes.find(e => e.category === category)?.rules || [];
        setEnvelopeRules(category, [...currentRules, newRule]);
    };

    return (
        <div className="envelope-panel">
            <h3>Manage Envelopes & Rules</h3>
            {envelopes.map(e => (
                <div key={e.category} className="envelope-item">
                    <label>{e.category} (Alloc: KSh {e.allocated}, Spent: KSh {e.spent})</label>
                    <select value={e.priority} onChange={(ev) => {/* Update priority in store */ }}>
                        <option value={1}>High (Protect)</option>
                        <option value={2}>Medium</option>
                        <option value={3}>Low (Cut First)</option>
                    </select>
                    <button onClick={() => addRule(e.category)}>Add Rule</button>
                    <button onClick={() => applyAutoAdjust('overspend')}>Test Adjust</button>
                </div>
            ))}
        </div>
    );
};