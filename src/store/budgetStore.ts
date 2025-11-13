// src/store/budgetStore.ts
import { create } from 'zustand';

interface Vendor {
    id: string;
    name: string;
    quote: number;
    paid: number;
    dueDate: string;
}

export interface Scenario {
    id: string;
    name: string;
    timestamp: string;
    guests: number;
    expenses: Vendor[];
}

export interface BudgetState {
    guests: number;
    expenses: Vendor[];
    totalBudget: number;
    scenarios: Scenario[];
    currentScenarioId: string | null;
    setGuests: (n: number) => void;
    addExpense: (v: Vendor) => void;
    updateExpenseQuote: (id: string, quote: number) => void;
    updatePayment: (id: string, paid: number) => void;
    createScenario: () => void;
    loadScenario: (id: string) => void;
    deleteScenario: (id: string) => void;
    renameScenario: (id: string, name: string) => void;
}

export const useBudgetStore = create<BudgetState>((set, get) => ({
    guests: 50,
    totalBudget: 500000,
    expenses: [
        { id: '1', name: 'Venue', quote: 150000, paid: 150000, dueDate: '2025-08-01' },
        { id: '2', name: 'Catering', quote: 80000, paid: 40000, dueDate: '2025-08-10' },
        { id: '3', name: 'Decor', quote: 30000, paid: 0, dueDate: '2025-08-15' },
    ],
    scenarios: [],
    currentScenarioId: null,

    setGuests: (n) => set({ guests: n }),
    addExpense: (v) => set((s) => ({ expenses: [...s.expenses, v] })),
    updateExpenseQuote: (id, quote) => set((s) => ({
        expenses: s.expenses.map(e => e.id === id ? { ...e, quote } : e)
    })),
    updatePayment: (id, paid) => set((s) => ({
        expenses: s.expenses.map(e => e.id === id ? { ...e, paid } : e)
    })),

    createScenario: () => {
        const state = get();
        const newScenario: Scenario = {
            id: Date.now().toString(),
            name: `Scenario ${state.scenarios.length + 1}`,
            timestamp: new Date().toLocaleString(),
            guests: state.guests,
            expenses: state.expenses.map(e => ({ ...e }))
        };
        set({ scenarios: [...state.scenarios, newScenario] });
    },

    loadScenario: (id) => set((s) => {
        const scenario = s.scenarios.find(sc => sc.id === id);
        if (scenario) {
            return {
                guests: scenario.guests,
                expenses: scenario.expenses.map(e => ({ ...e })),
                currentScenarioId: id
            };
        }
        return s;
    }),

    deleteScenario: (id) => set((s) => ({
        scenarios: s.scenarios.filter(sc => sc.id !== id),
        currentScenarioId: s.currentScenarioId === id ? null : s.currentScenarioId
    })),

    renameScenario: (id, name) => set((s) => ({
        scenarios: s.scenarios.map(sc => sc.id === id ? { ...sc, name } : sc)
    })),
}));