import { PayslipData } from './payslip';

export const SAMPLE_PAYSLIP: PayslipData = {
  id: 'payslip_sample_ali_raza',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  company: {
    logo: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40" viewBox="0 0 120 40"><rect width="120" height="40" rx="8" fill="%232D2D2D"/><circle cx="24" cy="20" r="10" fill="%23B8860B"/><path d="M19 20 L23 24 L29 16" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text x="42" y="25" fill="%23C5A059" font-family="sans-serif" font-size="13" font-weight="bold">APEX</text><text x="80" y="25" fill="%23FAF4E6" font-family="sans-serif" font-size="13" font-weight="300">TECH</text></svg>',
    name: 'Apex Global Technologies Ltd.',
    address: 'Suite 400, Innovation Tower, Silicon Avenue\nTech District, CA 94016, United States',
    taxNif: 'US-EIN-84-2910384',
    phone: '+1 (555) 019-2834',
    email: 'payroll@apextechnologies.com',
  },
  employee: {
    fullName: 'Ali Raza',
    email: 'ali.raza@apextechnologies.com',
  },
  bank: {
    bankName: 'Standard Chartered Bank',
    beneficiaryName: 'Ali Raza',
    iban: 'PK36SCBL0000001123456701',
  },
  work: {
    totalWorkFormat: 'minutes',
    totalMinutes: '8907',
    otherWorkTitle: 'Other Work',
    otherWorkValue: '',
    hasOvertime: true,
    overtimeFormat: 'minutes',
    overtimeMinutes: '420',
    overtimeOther: '',
    workingDays: '22',
    offDays: '8',
  },
  salary: {
    currency: 'USD',
    basicSalary: '3800',
    fullTimeSalary: '800',
    overtimeSalary: '350',
    advance: '250',
    otherLabel: 'Performance Bonus',
    otherAmount: '500',
  },
  payPeriod: {
    frequency: 'Monthly',
    salaryMonth: '2025-10',
    isCustomPeriod: false,
    customStartDate: '',
    customEndDate: '',
    payDateOption: 'last_day',
    customPayDate: '',
  },
};
