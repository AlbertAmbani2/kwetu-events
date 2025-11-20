// src/store/budgetStore.ts
import { create } from 'zustand';

interface Vendor { /* Unchanged */ }

export interface Scenario { /* Unchanged, exported */ }

interface Envelope {
    category: string;
    allocated: number;
    spent: number;
    rules: Rule[];
    priority: number; // 1=high (protect), 3=low (cut first)
}

interface Rule {
    trigger: 'guest_increase' | 'overspend';
    reallocateFrom: string; // Low-priority category
    percent: number;
}

interface BudgetState {
    guests: number;
    envelopes: Envelope[];
    totalBudget: number;
    scenarios: Scenario[];
    currentScenarioId: string | null;
    setGuests: (n: number) => void;
    addEnvelope: (e: Envelope) => void;
    setEnvelopeRules: (category: string, rules: Rule[]) => void;
    applyAutoAdjust: (trigger: string) => void;
    suggestOptimizations: () => Suggestion[];
    setEnvelopesFromImport: (imported: Partial<Envelope>[]) => void;
    // ... other actions like createScenario, loadScenario, etc. unchanged
}

interface Suggestion {
    from: string;
    to: string;
    amount: number;
}

export const useBudgetStore = create<BudgetState>((set, get) => ({
    guests: 50,
    totalBudget: 500000,
    envelopes: [
        { category: 'Venue', allocated: 150000, spent: 150000, rules: [], priority: 2 },
        { category: 'Catering', allocated: 80000, spent: 40000, rules: [{ trigger: 'guest_increase', reallocateFrom: 'Decor', percent: 15 }], priority: 1 },
        { category: 'Decor', allocated: 30000, spent: 0, rules: [], priority: 3 },
    ],
    scenarios: [],
    currentScenarioId: null,

    setGuests: (n) => {
        const state = get();
        set({ guests: n });
        if (n > state.guests) state.applyAutoAdjust('guest_increase');
    },

    addEnvelope: (e) => set((s) => ({ envelopes: [...s.envelopes, e] })),

    setEnvelopeRules: (category, rules) => set((s) => ({
        envelopes: s.envelopes.map(e => e.category === category ? { ...e, rules } : e)
    })),

    applyAutoAdjust: (trigger) => {
        const state = get();
        let updatedEnvelopes = [...state.envelopes];
        updatedEnvelopes.forEach(e => {
            e.rules.filter(r => r.trigger === trigger).forEach(rule => {
                const source = updatedEnvelopes.find(env => env.category === rule.reallocateFrom);
                if (source && source.priority > e.priority) { // Only pull from lower priority
                    const amount = (source.allocated * rule.percent) / 100;
                    source.allocated -= amount;
                    e.allocated += amount;
                    // Rollover: If source negative, set to 0 and log rollover
                    if (source.allocated < 0) source.allocated = 0;
                }
            });
        });
        set({ envelopes: updatedEnvelopes });
    },

    suggestOptimizations: () => {
        const state = get();
        const suggestions: Suggestion[] = [];
        state.envelopes.forEach(e => {
            const overspend = e.spent - e.allocated;
            if (overspend > 0) {
                const lowPriority = state.envelopes.filter(env => env.priority > e.priority && env.allocated > env.spent);
                lowPriority.forEach(source => {
                    const available = source.allocated - source.spent;
                    suggestions.push({ from: source.category, to: e.category, amount: Math.min(overspend, available * 0.2) }); // Suggest 20% max
                });
            }
        });
        return suggestions;
    },

    setEnvelopesFromImport: (imported) => set((s) => ({
        envelopes: imported.map(imp => ({
            category: imp.category || 'Uncategorized',
            allocated: imp.allocated || 0,
            spent: imp.spent || 0,
            rules: [], // Auto-assign basic rules based on category if desired
            priority: 2 // Default medium
        }))
    })),

    // ... other actions unchanged
}));