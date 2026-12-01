export type Currency = 'PKR' | 'EUR' | 'GBP' | 'USD';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  label: string;
  name: string;
}

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  PKR: { code: 'PKR', symbol: '₨', label: 'PKR (₨)', name: 'Pakistani Rupee' },
  EUR: { code: 'EUR', symbol: '€', label: 'EUR (€)', name: 'Euro' },
  GBP: { code: 'GBP', symbol: '£', label: 'GBP (£)', name: 'British Pound' },
  USD: { code: 'USD', symbol: '$', label: 'USD ($)', name: 'US Dollar' },
};

export type LogoAlignment = 'left' | 'center' | 'right';
export type LogoSize = 'small' | 'medium' | 'large';

export interface CompanyDetails {
  logo: string; // base64 data url or svg
  logoAlignment?: LogoAlignment;
  logoSize?: LogoSize;
  name: string;
  address: string;
  taxNif: string;
  phone: string;
  email: string;
}

export interface EmployeeDetails {
  fullName: string;
  email: string; // Optional
}

export interface BankDetails {
  bankName: string;
  beneficiaryName: string;
  iban: string;
}

export type TotalWorkFormat = 'minutes' | 'other';
export type OvertimeFormat = 'minutes' | 'other';

export interface WorkDetails {
  totalWorkFormat: TotalWorkFormat;
  totalMinutes: string; // numeric string e.g. "8907"
  otherWorkTitle: string; // editable title, default "Other Work"
  otherWorkValue: string; // free text input e.g. "Units Completed: 120"
  hasOvertime: boolean;
  overtimeFormat: OvertimeFormat;
  overtimeMinutes: string;
  overtimeOther: string;
  workingDays: string;
  offDays: string;
}

export interface SalaryDetails {
  currency: Currency;
  basicSalary: string;
  fullTimeSalary: string;
  overtimeSalary: string;
  advance: string;
  deductions?: string;
  otherLabel: string; // editable label, default "Other"
  otherAmount: string;
}

export type PayFrequency = 'Weekly' | 'Monthly';

export type PayDateOption = 
  | '1st' 
  | '5th' 
  | '10th' 
  | '15th' 
  | 'last_day' 
  | 'custom';

export interface PayPeriodDetails {
  frequency: PayFrequency;
  salaryMonth: string; // e.g. "2025-10" or "October 2025"
  isCustomPeriod: boolean;
  customStartDate: string; // YYYY-MM-DD
  customEndDate: string; // YYYY-MM-DD
  payDateOption: PayDateOption;
  customPayDate: string; // YYYY-MM-DD
}

export interface PayslipData {
  id: string;
  createdAt: string;
  updatedAt: string;
  company: CompanyDetails;
  employee: EmployeeDetails;
  bank: BankDetails;
  work: WorkDetails;
  salary: SalaryDetails;
  payPeriod: PayPeriodDetails;
}

export interface DraftItem {
  id: string;
  employeeName: string;
  month: string;
  savedTimestamp: string;
  data: PayslipData;
}
