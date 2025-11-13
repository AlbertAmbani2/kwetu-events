// src/components/BudgetStressTest/ExportButton.tsx
import { useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';

export const ExportButton = () => {
    const btnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const pulse = () => {
            btnRef.current?.classList.add('pulse');
            setTimeout(() => btnRef.current?.classList.remove('pulse'), 1500);
        };
        const interval = setInterval(pulse, 5000);
        return () => clearInterval(interval);
    }, []);

    const exportPNG = () => {
        const el = document.querySelector('.stress-test') as HTMLElement;
        if (el) {
            html2canvas(el).then(canvas => {
                const link = document.createElement('a');
                link.download = `kwetu-stress-test-${new Date().toISOString().slice(0, 10)}.png`;
                link.href = canvas.toDataURL();
                link.click();
            });
        }
    };

    return (
        <button ref={btnRef} className="export-btn" onClick={exportPNG}>
            Export Snapshot
        </button>
    );
};