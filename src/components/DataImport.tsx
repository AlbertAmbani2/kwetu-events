// src/components/DataImport.tsx
import { useState } from 'react';
import Papa from 'papaparse'; // Install: npm install papaparse
import { useBudgetStore } from '../store/budgetStore';
import './DataImport.css';

export const DataImport = () => {
    const { setEnvelopesFromImport } = useBudgetStore();
    const [file, setFile] = useState<File | null>(null);

    const handleImport = () => {
        if (file) {
            Papa.parse(file, {
                header: true,
                complete: (results) => {
                    const importedEnvelopes = results.data.map((row: any) => ({
                        category: row.category,
                        allocated: parseFloat(row.allocated) || 0,
                        spent: parseFloat(row.spent) || 0,
                        rules: [], // Add rules later
                    }));
                    setEnvelopesFromImport(importedEnvelopes);
                },
            });
        }
    };

    return (
        <div className="data-import">
            <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            <button onClick={handleImport}>Import Past Event Data</button>
            <p>Upload CSV: category,allocated,spent</p>
        </div>
    );
};