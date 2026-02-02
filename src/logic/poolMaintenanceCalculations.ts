export interface PoolMaintenanceInput {
    poolType: 'above-ground' | 'vinyl' | 'fiberglass' | 'concrete';
    poolSize: 'small' | 'medium' | 'large';
    climate: 'cold' | 'moderate' | 'warm';
    serviceType: 'diy' | 'weekly' | 'biweekly';
    features: {
        heater: boolean;
        saltwater: boolean;
    };
    usageLevel: 'light' | 'moderate' | 'heavy';
}

export interface PoolMaintenanceResult {
    annualLow: number;
    annualHigh: number;
    monthlyLow: number;
    monthlyHigh: number;
    chemicalCostLow: number;
    chemicalCostHigh: number;
    serviceCostLow: number;
    serviceCostHigh: number;
    equipmentCostLow: number;
    equipmentCostHigh: number;
    heaterCostLow: number;
    heaterCostHigh: number;
    saltwaterCostLow: number;
    saltwaterCostHigh: number;
    energyNote: string;
    seasonalNote: string;
}

const BASE_COSTS: Record<string, { low: number; high: number }> = {
    'above-ground': { low: 300, high: 600 },
    'vinyl': { low: 600, high: 1200 },
    'fiberglass': { low: 500, high: 1000 },
    'concrete': { low: 800, high: 1500 }
};

const SERVICE_COSTS: Record<string, { low: number; high: number }> = {
    'diy': { low: 0, high: 0 },
    'weekly': { low: 1200, high: 2000 },
    'biweekly': { low: 700, high: 1200 }
};

const SIZE_MULTIPLIERS: Record<string, number> = {
    'small': 1.0,
    'medium': 1.20,
    'large': 1.40
};

const CLIMATE_MULTIPLIERS: Record<string, number> = {
    'cold': 0.90,
    'moderate': 1.0,
    'warm': 1.20
};

const USAGE_MULTIPLIERS: Record<string, number> = {
    'light': 0.90,
    'moderate': 1.0,
    'heavy': 1.25
};

const ENERGY_NOTES: Record<string, string> = {
    'above-ground': 'Pump operation: $20-$40/month during season. Shorter season in cold climates reduces annual costs.',
    'vinyl': 'Pump operation: $40-$80/month. Filter and pump typically run 8-12 hours daily.',
    'fiberglass': 'Pump operation: $40-$80/month. Smooth surface reduces algae growth and chemical needs.',
    'concrete': 'Pump operation: $50-$100/month. Porous surface requires more chemicals and longer filtration.'
};

const SEASONAL_NOTES: Record<string, string> = {
    'cold': 'Winterization required ($150-$300). Shorter 3-4 month season reduces annual chemical costs.',
    'moderate': 'Optional winterization. Swimming season typically 5-7 months. Spring opening costs $150-$250.',
    'warm': 'Year-round maintenance needed. No winterization but higher chemical use due to sun and heat.'
};

export function calculatePoolMaintenanceCost(input: PoolMaintenanceInput): PoolMaintenanceResult {
    // Base maintenance cost (DIY chemicals and supplies)
    const baseCost = BASE_COSTS[input.poolType];
    let chemicalLow = baseCost.low;
    let chemicalHigh = baseCost.high;

    // Apply size modifier to chemicals
    const sizeMultiplier = SIZE_MULTIPLIERS[input.poolSize];
    chemicalLow = Math.round(chemicalLow * sizeMultiplier);
    chemicalHigh = Math.round(chemicalHigh * sizeMultiplier);

    // Apply climate modifier
    const climateMultiplier = CLIMATE_MULTIPLIERS[input.climate];
    chemicalLow = Math.round(chemicalLow * climateMultiplier);
    chemicalHigh = Math.round(chemicalHigh * climateMultiplier);

    // Apply usage modifier
    const usageMultiplier = USAGE_MULTIPLIERS[input.usageLevel];
    chemicalLow = Math.round(chemicalLow * usageMultiplier);
    chemicalHigh = Math.round(chemicalHigh * usageMultiplier);

    // Service costs
    const serviceCost = SERVICE_COSTS[input.serviceType];
    let serviceCostLow = serviceCost.low;
    let serviceCostHigh = serviceCost.high;

    // Apply size modifier to service costs too (larger pools = more time)
    if (input.serviceType !== 'diy') {
        serviceCostLow = Math.round(serviceCostLow * sizeMultiplier);
        serviceCostHigh = Math.round(serviceCostHigh * sizeMultiplier);
    }

    // Equipment operating costs (electricity for pump, filter)
    let equipmentCostLow = input.poolType === 'above-ground' ? 150 : 350;
    let equipmentCostHigh = input.poolType === 'above-ground' ? 300 : 700;

    // Adjust for climate (longer season = more operating costs)
    equipmentCostLow = Math.round(equipmentCostLow * climateMultiplier);
    equipmentCostHigh = Math.round(equipmentCostHigh * climateMultiplier);

    // Feature costs
    const heaterCostLow = input.features.heater ? 200 : 0;
    const heaterCostHigh = input.features.heater ? 500 : 0;

    const saltwaterCostLow = input.features.saltwater ? 150 : 0;
    const saltwaterCostHigh = input.features.saltwater ? 300 : 0;

    // Calculate totals
    const annualLow = chemicalLow + serviceCostLow + equipmentCostLow + heaterCostLow + saltwaterCostLow;
    const annualHigh = chemicalHigh + serviceCostHigh + equipmentCostHigh + heaterCostHigh + saltwaterCostHigh;

    // Monthly estimates (divide by active months based on climate)
    const activeMonths = input.climate === 'cold' ? 5 : input.climate === 'moderate' ? 8 : 12;
    const monthlyLow = Math.round(annualLow / activeMonths);
    const monthlyHigh = Math.round(annualHigh / activeMonths);

    return {
        annualLow,
        annualHigh,
        monthlyLow,
        monthlyHigh,
        chemicalCostLow: chemicalLow,
        chemicalCostHigh: chemicalHigh,
        serviceCostLow,
        serviceCostHigh,
        equipmentCostLow,
        equipmentCostHigh,
        heaterCostLow,
        heaterCostHigh,
        saltwaterCostLow,
        saltwaterCostHigh,
        energyNote: ENERGY_NOTES[input.poolType],
        seasonalNote: SEASONAL_NOTES[input.climate]
    };
}
