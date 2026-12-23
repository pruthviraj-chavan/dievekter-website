export interface SalaryInput {
  /** Monthly rate of each part of the wages, in paise */
  rates: number[];
  totalDays: number;
  paidDays: number;
  overtime: number;
  bonus: number;
  deductions: number[];
}

export interface SalaryResult {
  /** What was earned of each rate after absent days, rounded to a whole rupee */
  earned: number[];
  gross: number;
  deductionTotal: number;
  net: number;
}

const sum = (values: number[]) => values.reduce((acc, value) => acc + value, 0);

export function calculateSalary(input: SalaryInput): SalaryResult {
  const { totalDays, paidDays } = input;
  const share = totalDays > 0 && paidDays > 0 ? Math.min(1, paidDays / totalDays) : 0;
  const earned = input.rates.map((rate) =>
    share === 1 ? rate : Math.round((rate * share) / 100) * 100,
  );
  const gross = sum(earned) + input.overtime + input.bonus;
  const deductionTotal = sum(input.deductions);
  return { earned, gross, deductionTotal, net: gross - deductionTotal };
}
