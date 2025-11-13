// src/components/BudgetStressTest/StressSliders.tsx
import { useState } from 'react';
import { useBudgetStore } from '../../store/budgetStore';
import './StressSliders.css';

export const StressSliders = () => {
    const [open, setOpen] = useState(true);
    const { guests, expenses, setGuests, updateExpenseQuote } = useBudgetStore();
    const baseGuests = 50;

    return (
        <div className={`stress-sliders ${open ? 'open' : ''}`}>
            <button className="toggle" onClick={() => setOpen(!open)}>
                Stress Test {open ? '−' : '+'}
            </button>

            {open && (
                <>
                    <div className="slider">
                        <label>
                            Extra Guests <span className="delta">+{guests - baseGuests}</span>
                        </label>
                        <input
                            type="range"
                            min="-20" max="50" step="5"
                            value={guests - baseGuests}
                            onChange={(e) => setGuests(baseGuests + Number(e.target.value))}
                        />
                    </div>

                    {expenses.slice(0, 2).map(exp => {
                        const base = exp.name === 'Catering' ? 80000 : 150000;
                        const overrun = Math.round(((exp.quote - base) / base) * 100);
                        return (
                            <div key={exp.id} className="slider">
                                <label>
                                    {exp.name} Overrun <span className="delta">+{overrun}%</span>
                                </label>
                                <input
                                    type="range"
                                    min="0" max="50" step="5"
                                    value={overrun}
                                    onChange={(e) => {
                                        const pct = Number(e.target.value);
                                        updateExpenseQuote(exp.id, base * (1 + pct / 100));
                                    }}
                                />
                            </div>
                        );
                    })}
                </>
            )}
        </div>
    );
};