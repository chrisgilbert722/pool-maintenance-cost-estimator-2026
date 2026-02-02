import React from 'react';
import type { PoolMaintenanceInput } from '../logic/poolMaintenanceCalculations';

interface InputCardProps {
    values: PoolMaintenanceInput;
    onChange: (field: string, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    const handleFeatureChange = (feature: keyof PoolMaintenanceInput['features'], checked: boolean) => {
        onChange(`features.${feature}`, checked);
    };

    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="poolType">Pool Type</label>
                    <select
                        id="poolType"
                        value={values.poolType}
                        onChange={(e) => onChange('poolType', e.target.value)}
                    >
                        <option value="above-ground">Above-Ground</option>
                        <option value="vinyl">In-Ground (Vinyl Liner)</option>
                        <option value="fiberglass">In-Ground (Fiberglass)</option>
                        <option value="concrete">In-Ground (Concrete / Gunite)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="poolSize">Pool Size</label>
                    <select
                        id="poolSize"
                        value={values.poolSize}
                        onChange={(e) => onChange('poolSize', e.target.value)}
                    >
                        <option value="small">Small (under 15,000 gal)</option>
                        <option value="medium">Medium (15,000-25,000 gal)</option>
                        <option value="large">Large (over 25,000 gal)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="climate">Climate</label>
                    <select
                        id="climate"
                        value={values.climate}
                        onChange={(e) => onChange('climate', e.target.value)}
                    >
                        <option value="cold">Cold (Short season)</option>
                        <option value="moderate">Moderate (5-7 months)</option>
                        <option value="warm">Warm (Year-round)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="serviceType">Service Type</label>
                    <select
                        id="serviceType"
                        value={values.serviceType}
                        onChange={(e) => onChange('serviceType', e.target.value)}
                    >
                        <option value="diy">DIY Maintenance</option>
                        <option value="weekly">Professional Weekly</option>
                        <option value="biweekly">Professional Bi-Weekly</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="usageLevel">Usage Level</label>
                    <select
                        id="usageLevel"
                        value={values.usageLevel}
                        onChange={(e) => onChange('usageLevel', e.target.value)}
                    >
                        <option value="light">Light (1-2x/week)</option>
                        <option value="moderate">Moderate (3-4x/week)</option>
                        <option value="heavy">Heavy (Daily use)</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <label style={{ marginBottom: 'var(--space-3)', display: 'block' }}>Pool Features</label>
                <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="heater"
                            checked={values.features.heater}
                            onChange={(e) => handleFeatureChange('heater', e.target.checked)}
                        />
                        <label htmlFor="heater">Pool Heater</label>
                    </div>
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="saltwater"
                            checked={values.features.saltwater}
                            onChange={(e) => handleFeatureChange('saltwater', e.target.checked)}
                        />
                        <label htmlFor="saltwater">Saltwater System</label>
                    </div>
                </div>
            </div>
        </div>
    );
};
