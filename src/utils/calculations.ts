import { SalaryDetails, Currency, CURRENCIES } from '../types/payslip';

/**
 * Parses numeric string to clean float, defaulting to 0 for invalid/empty inputs
 */
export function parseAmount(val: string | number | undefined | null): number {
  if (val === undefined || val === null) return 0;
  if (typeof val === 'number') return isNaN(val) ? 0 : val;
  const cleaned = val.replace(/,/g, '').trim();
  if (!cleaned) return 0;
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}

/**
 * Calculates Gross Pay = Basic + Full-time + Overtime + Other
 */
export function calculateGrossPay(salary: Partial<SalaryDetails>): number {
  const basic = parseAmount(salary.basicSalary);
  const fullTime = parseAmount(salary.fullTimeSalary);
  const overtime = parseAmount(salary.overtimeSalary);
  const other = parseAmount(salary.otherAmount);

  return basic + fullTime + overtime + other;
}

/**
 * Calculates Net Pay = (Basic + Full-time + Overtime + Other) - (Advance + Deductions)
 */
export function calculateNetPay(salary: Partial<SalaryDetails>): number {
  const gross = calculateGrossPay(salary);
  const advance = parseAmount(salary.advance);
  const deductions = parseAmount(salary.deductions);
  return gross - (advance + deductions);
}

/**
 * Converts minutes to hours with 2 decimal precision.
 * e.g. 8907 -> { hours: 148.45, formatted: "8907 mins ≈ 148.45 hrs", shortFormatted: "148.45 hrs" }
 */
export function minutesToHours(minutesInput: number | string | undefined | null): {
  minutes: number;
  hours: number;
  formatted: string;
  shortFormatted: string;
} {
  const minutes = parseAmount(minutesInput);
  if (minutes <= 0) {
    return {
      minutes: 0,
      hours: 0,
      formatted: '0 mins = 0.00 hrs',
      shortFormatted: '0.00 hrs',
    };
  }

  const hours = Math.round((minutes / 60) * 100) / 100;
  return {
    minutes,
    hours,
    formatted: `${minutes} mins ≈ ${hours.toFixed(2)} hrs`,
    shortFormatted: `${hours.toFixed(2)} hrs`,
  };
}

/**
 * Formats a number with thousand separators and 2 decimal places
 */
export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats currency with its symbol and standard thousand separators
 * e.g. formatCurrency(1250.5, 'USD') -> "$1,250.50"
 * e.g. formatCurrency(50000, 'PKR') -> "₨50,000.00"
 */
export function formatCurrency(amount: number, currency: Currency = 'USD'): string {
  const symbol = CURRENCIES[currency]?.symbol || '$';
  const formattedNum = formatNumber(amount);
  return `${symbol}${formattedNum}`;
}
