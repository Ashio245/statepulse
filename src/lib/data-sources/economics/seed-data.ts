/**
 * Realistic seed economic data for all 50 U.S. states.
 * Based on approximate 2024–2025 ranges from Census, BLS, BEA.
 * This data ships with the app so it works immediately;
 * live adapters replace it when activated.
 */

export interface RawEconomicData {
  abbreviation: string;
  population: number;
  medianHouseholdIncome: number;
  personalIncomePerCapita: number;
  unemploymentRate: number;
  gdpBillions: number;
  gdpGrowthRate: number;
  discretionarySpendIndex: number;
  tourismIndex: number;
}

export const SEED_ECONOMIC_DATA: RawEconomicData[] = [
  { abbreviation: 'AL', population: 5108468, medianHouseholdIncome: 56950, personalIncomePerCapita: 46200, unemploymentRate: 3.1, gdpBillions: 280, gdpGrowthRate: 1.8, discretionarySpendIndex: 82, tourismIndex: 75 },
  { abbreviation: 'AK', population: 733536, medianHouseholdIncome: 80230, personalIncomePerCapita: 62800, unemploymentRate: 4.5, gdpBillions: 56, gdpGrowthRate: -0.3, discretionarySpendIndex: 95, tourismIndex: 110 },
  { abbreviation: 'AZ', population: 7431344, medianHouseholdIncome: 72580, personalIncomePerCapita: 51600, unemploymentRate: 3.6, gdpBillions: 445, gdpGrowthRate: 3.8, discretionarySpendIndex: 98, tourismIndex: 120 },
  { abbreviation: 'AR', population: 3067732, medianHouseholdIncome: 52528, personalIncomePerCapita: 44800, unemploymentRate: 3.4, gdpBillions: 155, gdpGrowthRate: 1.5, discretionarySpendIndex: 78, tourismIndex: 65 },
  { abbreviation: 'CA', population: 38965193, medianHouseholdIncome: 91905, personalIncomePerCapita: 72500, unemploymentRate: 4.8, gdpBillions: 3900, gdpGrowthRate: 2.9, discretionarySpendIndex: 130, tourismIndex: 175 },
  { abbreviation: 'CO', population: 5877610, medianHouseholdIncome: 87598, personalIncomePerCapita: 67200, unemploymentRate: 3.2, gdpBillions: 468, gdpGrowthRate: 3.5, discretionarySpendIndex: 120, tourismIndex: 145 },
  { abbreviation: 'CT', population: 3617176, medianHouseholdIncome: 90213, personalIncomePerCapita: 77900, unemploymentRate: 3.8, gdpBillions: 310, gdpGrowthRate: 1.6, discretionarySpendIndex: 125, tourismIndex: 95 },
  { abbreviation: 'DE', population: 1018396, medianHouseholdIncome: 75275, personalIncomePerCapita: 55500, unemploymentRate: 3.9, gdpBillions: 82, gdpGrowthRate: 1.2, discretionarySpendIndex: 100, tourismIndex: 85 },
  { abbreviation: 'FL', population: 22610726, medianHouseholdIncome: 67917, personalIncomePerCapita: 57800, unemploymentRate: 3.0, gdpBillions: 1450, gdpGrowthRate: 4.1, discretionarySpendIndex: 108, tourismIndex: 190 },
  { abbreviation: 'GA', population: 11029227, medianHouseholdIncome: 66559, personalIncomePerCapita: 52100, unemploymentRate: 3.2, gdpBillions: 730, gdpGrowthRate: 3.2, discretionarySpendIndex: 100, tourismIndex: 115 },
  { abbreviation: 'HI', population: 1435138, medianHouseholdIncome: 88006, personalIncomePerCapita: 61200, unemploymentRate: 3.1, gdpBillions: 95, gdpGrowthRate: 1.8, discretionarySpendIndex: 105, tourismIndex: 195 },
  { abbreviation: 'ID', population: 1964726, medianHouseholdIncome: 69208, personalIncomePerCapita: 48200, unemploymentRate: 2.9, gdpBillions: 105, gdpGrowthRate: 4.2, discretionarySpendIndex: 90, tourismIndex: 100 },
  { abbreviation: 'IL', population: 12549689, medianHouseholdIncome: 74225, personalIncomePerCapita: 63100, unemploymentRate: 4.3, gdpBillions: 1050, gdpGrowthRate: 1.4, discretionarySpendIndex: 110, tourismIndex: 130 },
  { abbreviation: 'IN', population: 6862199, medianHouseholdIncome: 62165, personalIncomePerCapita: 49800, unemploymentRate: 3.3, gdpBillions: 430, gdpGrowthRate: 2.1, discretionarySpendIndex: 90, tourismIndex: 80 },
  { abbreviation: 'IA', population: 3207004, medianHouseholdIncome: 65620, personalIncomePerCapita: 53600, unemploymentRate: 2.8, gdpBillions: 215, gdpGrowthRate: 1.0, discretionarySpendIndex: 92, tourismIndex: 60 },
  { abbreviation: 'KS', population: 2940546, medianHouseholdIncome: 66150, personalIncomePerCapita: 54200, unemploymentRate: 2.9, gdpBillions: 195, gdpGrowthRate: 1.3, discretionarySpendIndex: 90, tourismIndex: 55 },
  { abbreviation: 'KY', population: 4526154, medianHouseholdIncome: 55573, personalIncomePerCapita: 46500, unemploymentRate: 3.9, gdpBillions: 240, gdpGrowthRate: 1.7, discretionarySpendIndex: 80, tourismIndex: 85 },
  { abbreviation: 'LA', population: 4573749, medianHouseholdIncome: 52800, personalIncomePerCapita: 47600, unemploymentRate: 4.2, gdpBillions: 270, gdpGrowthRate: 0.8, discretionarySpendIndex: 80, tourismIndex: 125 },
  { abbreviation: 'ME', population: 1395722, medianHouseholdIncome: 66565, personalIncomePerCapita: 54800, unemploymentRate: 3.2, gdpBillions: 82, gdpGrowthRate: 1.5, discretionarySpendIndex: 88, tourismIndex: 110 },
  { abbreviation: 'MD', population: 6180253, medianHouseholdIncome: 94991, personalIncomePerCapita: 67800, unemploymentRate: 3.0, gdpBillions: 470, gdpGrowthRate: 2.0, discretionarySpendIndex: 125, tourismIndex: 105 },
  { abbreviation: 'MA', population: 7001399, medianHouseholdIncome: 96505, personalIncomePerCapita: 78500, unemploymentRate: 3.4, gdpBillions: 680, gdpGrowthRate: 2.8, discretionarySpendIndex: 135, tourismIndex: 140 },
  { abbreviation: 'MI', population: 10037261, medianHouseholdIncome: 64488, personalIncomePerCapita: 52400, unemploymentRate: 4.1, gdpBillions: 620, gdpGrowthRate: 1.3, discretionarySpendIndex: 92, tourismIndex: 105 },
  { abbreviation: 'MN', population: 5737915, medianHouseholdIncome: 80441, personalIncomePerCapita: 62500, unemploymentRate: 2.7, gdpBillions: 430, gdpGrowthRate: 2.4, discretionarySpendIndex: 115, tourismIndex: 95 },
  { abbreviation: 'MS', population: 2939690, medianHouseholdIncome: 48610, personalIncomePerCapita: 39800, unemploymentRate: 3.7, gdpBillions: 125, gdpGrowthRate: 0.9, discretionarySpendIndex: 70, tourismIndex: 60 },
  { abbreviation: 'MO', population: 6196156, medianHouseholdIncome: 61847, personalIncomePerCapita: 51900, unemploymentRate: 3.1, gdpBillions: 380, gdpGrowthRate: 1.6, discretionarySpendIndex: 90, tourismIndex: 95 },
  { abbreviation: 'MT', population: 1132812, medianHouseholdIncome: 64240, personalIncomePerCapita: 52700, unemploymentRate: 2.5, gdpBillions: 64, gdpGrowthRate: 2.8, discretionarySpendIndex: 85, tourismIndex: 130 },
  { abbreviation: 'NE', population: 1978379, medianHouseholdIncome: 68420, personalIncomePerCapita: 57300, unemploymentRate: 2.4, gdpBillions: 155, gdpGrowthRate: 2.0, discretionarySpendIndex: 95, tourismIndex: 55 },
  { abbreviation: 'NV', population: 3194176, medianHouseholdIncome: 68720, personalIncomePerCapita: 52800, unemploymentRate: 5.2, gdpBillions: 215, gdpGrowthRate: 3.6, discretionarySpendIndex: 102, tourismIndex: 185 },
  { abbreviation: 'NH', population: 1402054, medianHouseholdIncome: 88235, personalIncomePerCapita: 66400, unemploymentRate: 2.3, gdpBillions: 102, gdpGrowthRate: 2.5, discretionarySpendIndex: 115, tourismIndex: 110 },
  { abbreviation: 'NJ', population: 9290841, medianHouseholdIncome: 89296, personalIncomePerCapita: 71200, unemploymentRate: 3.8, gdpBillions: 720, gdpGrowthRate: 2.1, discretionarySpendIndex: 125, tourismIndex: 120 },
  { abbreviation: 'NM', population: 2117522, medianHouseholdIncome: 55500, personalIncomePerCapita: 46100, unemploymentRate: 4.0, gdpBillions: 115, gdpGrowthRate: 1.8, discretionarySpendIndex: 78, tourismIndex: 100 },
  { abbreviation: 'NY', population: 19571216, medianHouseholdIncome: 75910, personalIncomePerCapita: 72100, unemploymentRate: 4.1, gdpBillions: 2050, gdpGrowthRate: 2.0, discretionarySpendIndex: 128, tourismIndex: 185 },
  { abbreviation: 'NC', population: 10835491, medianHouseholdIncome: 64043, personalIncomePerCapita: 52800, unemploymentRate: 3.4, gdpBillions: 680, gdpGrowthRate: 3.4, discretionarySpendIndex: 95, tourismIndex: 115 },
  { abbreviation: 'ND', population: 783926, medianHouseholdIncome: 68010, personalIncomePerCapita: 62500, unemploymentRate: 2.0, gdpBillions: 65, gdpGrowthRate: 1.0, discretionarySpendIndex: 92, tourismIndex: 50 },
  { abbreviation: 'OH', population: 11780017, medianHouseholdIncome: 61938, personalIncomePerCapita: 51800, unemploymentRate: 3.8, gdpBillions: 760, gdpGrowthRate: 1.2, discretionarySpendIndex: 90, tourismIndex: 90 },
  { abbreviation: 'OK', population: 4019800, medianHouseholdIncome: 58560, personalIncomePerCapita: 49200, unemploymentRate: 3.2, gdpBillions: 230, gdpGrowthRate: 2.0, discretionarySpendIndex: 82, tourismIndex: 70 },
  { abbreviation: 'OR', population: 4233358, medianHouseholdIncome: 73270, personalIncomePerCapita: 55500, unemploymentRate: 3.7, gdpBillions: 290, gdpGrowthRate: 2.5, discretionarySpendIndex: 100, tourismIndex: 120 },
  { abbreviation: 'PA', population: 12961683, medianHouseholdIncome: 68957, personalIncomePerCapita: 58900, unemploymentRate: 3.6, gdpBillions: 910, gdpGrowthRate: 1.5, discretionarySpendIndex: 100, tourismIndex: 105 },
  { abbreviation: 'RI', population: 1095962, medianHouseholdIncome: 73395, personalIncomePerCapita: 58200, unemploymentRate: 3.5, gdpBillions: 70, gdpGrowthRate: 1.4, discretionarySpendIndex: 98, tourismIndex: 90 },
  { abbreviation: 'SC', population: 5373555, medianHouseholdIncome: 59318, personalIncomePerCapita: 47500, unemploymentRate: 3.3, gdpBillions: 290, gdpGrowthRate: 3.0, discretionarySpendIndex: 85, tourismIndex: 120 },
  { abbreviation: 'SD', population: 919318, medianHouseholdIncome: 64975, personalIncomePerCapita: 56800, unemploymentRate: 2.1, gdpBillions: 66, gdpGrowthRate: 1.5, discretionarySpendIndex: 88, tourismIndex: 90 },
  { abbreviation: 'TN', population: 7126489, medianHouseholdIncome: 60000, personalIncomePerCapita: 51200, unemploymentRate: 3.3, gdpBillions: 450, gdpGrowthRate: 2.8, discretionarySpendIndex: 88, tourismIndex: 130 },
  { abbreviation: 'TX', population: 30503301, medianHouseholdIncome: 73035, personalIncomePerCapita: 56800, unemploymentRate: 3.9, gdpBillions: 2280, gdpGrowthRate: 3.9, discretionarySpendIndex: 105, tourismIndex: 145 },
  { abbreviation: 'UT', population: 3417734, medianHouseholdIncome: 86833, personalIncomePerCapita: 52600, unemploymentRate: 2.6, gdpBillions: 250, gdpGrowthRate: 4.5, discretionarySpendIndex: 105, tourismIndex: 135 },
  { abbreviation: 'VT', population: 647464, medianHouseholdIncome: 69543, personalIncomePerCapita: 56600, unemploymentRate: 2.2, gdpBillions: 40, gdpGrowthRate: 1.2, discretionarySpendIndex: 90, tourismIndex: 115 },
  { abbreviation: 'VA', population: 8642274, medianHouseholdIncome: 85873, personalIncomePerCapita: 64500, unemploymentRate: 2.8, gdpBillions: 640, gdpGrowthRate: 2.6, discretionarySpendIndex: 118, tourismIndex: 115 },
  { abbreviation: 'WA', population: 7812880, medianHouseholdIncome: 90325, personalIncomePerCapita: 69800, unemploymentRate: 3.8, gdpBillions: 720, gdpGrowthRate: 3.5, discretionarySpendIndex: 125, tourismIndex: 130 },
  { abbreviation: 'WV', population: 1770071, medianHouseholdIncome: 50536, personalIncomePerCapita: 42100, unemploymentRate: 4.6, gdpBillions: 85, gdpGrowthRate: 0.5, discretionarySpendIndex: 70, tourismIndex: 65 },
  { abbreviation: 'WI', population: 5910955, medianHouseholdIncome: 67080, personalIncomePerCapita: 55800, unemploymentRate: 2.9, gdpBillions: 380, gdpGrowthRate: 1.8, discretionarySpendIndex: 95, tourismIndex: 95 },
  { abbreviation: 'WY', population: 584057, medianHouseholdIncome: 68002, personalIncomePerCapita: 62200, unemploymentRate: 3.0, gdpBillions: 42, gdpGrowthRate: 1.6, discretionarySpendIndex: 88, tourismIndex: 120 },
];

export const SEED_LAST_UPDATED = '2025-12-15T00:00:00Z';
