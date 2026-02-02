import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { AdContainer } from './components/AdContainer';
import { calculatePoolMaintenanceCost, type PoolMaintenanceInput } from './logic/poolMaintenanceCalculations';

const App: React.FC = () => {
    const [input, setInput] = useState<PoolMaintenanceInput>({
        poolType: 'vinyl',
        poolSize: 'medium',
        climate: 'moderate',
        serviceType: 'diy',
        usageLevel: 'moderate',
        features: {
            heater: false,
            saltwater: false
        }
    });

    const handleChange = (field: string, value: string | boolean) => {
        if (field.startsWith('features.')) {
            const feature = field.split('.')[1] as keyof PoolMaintenanceInput['features'];
            setInput(prev => ({
                ...prev,
                features: {
                    ...prev.features,
                    [feature]: value
                }
            }));
        } else {
            setInput(prev => ({ ...prev, [field]: value }));
        }
    };

    const result = useMemo(() => calculatePoolMaintenanceCost(input), [input]);

    return (
        <div className="container">
            <Header />
            <main>
                <InputCard values={input} onChange={handleChange} />
                <ResultsPanel result={result} serviceType={input.serviceType} />
                <AdContainer slotId="native-mid" />
                <BreakdownTable result={result} />
                <SEOText />
            </main>
            <Footer />
            <AdContainer slotId="sticky-footer" sticky />
        </div>
    );
};

export default App;
