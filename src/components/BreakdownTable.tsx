import React from 'react';
import type { PoolMaintenanceResult } from '../logic/poolMaintenanceCalculations';

interface BreakdownTableProps {
    result: PoolMaintenanceResult;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const rows = [
        { label: 'Chemicals & Supplies', low: result.chemicalCostLow, high: result.chemicalCostHigh },
        { label: 'Equipment Operating Costs', low: result.equipmentCostLow, high: result.equipmentCostHigh }
    ];

    if (result.serviceCostLow > 0) {
        rows.push({ label: 'Professional Service', low: result.serviceCostLow, high: result.serviceCostHigh });
    }

    if (result.heaterCostLow > 0) {
        rows.push({ label: 'Heater Operating Cost', low: result.heaterCostLow, high: result.heaterCostHigh });
    }

    if (result.saltwaterCostLow > 0) {
        rows.push({ label: 'Saltwater System (Salt + Cell)', low: result.saltwaterCostLow, high: result.saltwaterCostHigh });
    }

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                Annual Cost Breakdown
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>{row.label}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.low)}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.high)}</td>
                        </tr>
                    ))}
                    <tr style={{ fontWeight: 600 }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Total Annual Cost</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.annualLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.annualHigh)}</td>
                    </tr>
                </tbody>
            </table>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                    <strong>Energy Costs:</strong> {result.energyNote}
                </p>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    <strong>Seasonal:</strong> {result.seasonalNote}
                </p>
            </div>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-warning)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem' }}>
                <strong>Note:</strong> Costs do not include major repairs, equipment replacement, or resurfacing. Budget additional funds for unexpected issues.
            </div>
        </div>
    );
};
