import React from 'react';
import type { PoolMaintenanceResult } from '../logic/poolMaintenanceCalculations';

interface ResultsPanelProps {
    result: PoolMaintenanceResult;
    serviceType: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getServiceLabel = (type: string): string => {
    const labels: Record<string, string> = {
        'diy': 'DIY Maintenance',
        'weekly': 'Weekly Service',
        'biweekly': 'Bi-Weekly Service'
    };
    return labels[type] || type;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, serviceType }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Annual Pool Maintenance Cost ({getServiceLabel(serviceType)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.annualLow)} – {formatCurrency(result.annualHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    Monthly average: {formatCurrency(result.monthlyLow)}–{formatCurrency(result.monthlyHigh)} during active season
                </p>
            </div>
        </div>
    );
};
