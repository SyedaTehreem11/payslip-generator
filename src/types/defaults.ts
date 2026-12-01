import { PayslipData } from './payslip';

export function getDefaultSalaryMonth(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function createEmptyPayslip(): PayslipData {
  const currentMonth = getDefaultSalaryMonth();
  return {
    id: `payslip_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    company: {
      logo: '',
      logoAlignment: 'left',
      logoSize: 'medium',
      name: '',
      address: '',
      taxNif: '',
      phone: '',
      email: '',
    },
    employee: {
      fullName: '',
      email: '',
    },
    bank: {
      bankName: '',
      beneficiaryName: '',
      iban: '',
    },
    work: {
      totalWorkFormat: 'minutes',
      totalMinutes: '',
      otherWorkTitle: 'Other Work',
      otherWorkValue: '',
      hasOvertime: false,
      overtimeFormat: 'minutes',
      overtimeMinutes: '',
      overtimeOther: '',
      workingDays: '',
      offDays: '',
    },
    salary: {
      currency: 'USD',
      basicSalary: '',
      fullTimeSalary: '',
      overtimeSalary: '',
      advance: '',
      deductions: '',
      otherLabel: 'Other',
      otherAmount: '',
    },
    payPeriod: {
      frequency: 'Monthly',
      salaryMonth: currentMonth,
      isCustomPeriod: false,
      customStartDate: '',
      customEndDate: '',
      payDateOption: 'last_day',
      customPayDate: '',
    },
  };
}
