import { describe, it, expect } from 'vitest';
import {
  getOrdinalSuffix,
  parseYearMonth,
  formatOrdinalDate,
  getMonthDateRange,
  resolvePayDate,
  generatePdfFilename,
  isFullCalendarMonth,
  formatPdfPayPeriod,
} from './dateUtils';
import { PayPeriodDetails } from '../types/payslip';

describe('dateUtils', () => {
  describe('getOrdinalSuffix', () => {
    it('appends correct suffixes to numbers', () => {
      expect(getOrdinalSuffix(1)).toBe('1st');
      expect(getOrdinalSuffix(2)).toBe('2nd');
      expect(getOrdinalSuffix(3)).toBe('3rd');
      expect(getOrdinalSuffix(4)).toBe('4th');
      expect(getOrdinalSuffix(11)).toBe('11th');
      expect(getOrdinalSuffix(12)).toBe('12th');
      expect(getOrdinalSuffix(13)).toBe('13th');
      expect(getOrdinalSuffix(21)).toBe('21st');
      expect(getOrdinalSuffix(22)).toBe('22nd');
      expect(getOrdinalSuffix(23)).toBe('23rd');
      expect(getOrdinalSuffix(31)).toBe('31st');
    });
  });

  describe('parseYearMonth', () => {
    it('parses valid YYYY-MM strings', () => {
      expect(parseYearMonth('2025-10')).toEqual({ year: 2025, month: 10 });
      expect(parseYearMonth('2026-02')).toEqual({ year: 2026, month: 2 });
    });
  });

  describe('getMonthDateRange', () => {
    it('returns auto-displayed date range e.g. "1st October 2025 – 31st October 2025"', () => {
      const oct2025 = getMonthDateRange('2025-10');
      expect(oct2025.formattedRange).toBe('1st October 2025 – 31st October 2025');
      expect(oct2025.startDateStr).toBe('2025-10-01');
      expect(oct2025.endDateStr).toBe('2025-10-31');

      const feb2024Leap = getMonthDateRange('2024-02');
      expect(feb2024Leap.formattedRange).toBe('1st February 2024 – 29th February 2024');

      const apr2025 = getMonthDateRange('2025-04');
      expect(apr2025.formattedRange).toBe('1st April 2025 – 30th April 2025');
    });
  });

  describe('resolvePayDate', () => {
    it('resolves 1st, 5th, 10th, 15th, and Last day of month', () => {
      expect(resolvePayDate('1st', '2025-10')).toBe('1st October 2025');
      expect(resolvePayDate('5th', '2025-10')).toBe('5th October 2025');
      expect(resolvePayDate('10th', '2025-10')).toBe('10th October 2025');
      expect(resolvePayDate('15th', '2025-10')).toBe('15th October 2025');
      expect(resolvePayDate('last_day', '2025-10')).toBe('31st October 2025');
      expect(resolvePayDate('last_day', '2025-04')).toBe('30th April 2025');
    });

    it('resolves custom date', () => {
      expect(resolvePayDate('custom', '2025-10', '2025-10-25')).toBe('25th October 2025');
      expect(resolvePayDate('custom', '2025-10', '')).toBe('Select custom date');
    });
  });

  describe('generatePdfFilename', () => {
    it('formats filename as {EmployeeName}_Payslip_{MonthYear}.pdf', () => {
      expect(generatePdfFilename('Ali Raza', '2025-10')).toBe('AliRaza_Payslip_October2025.pdf');
      expect(generatePdfFilename('Sarah Connor', '2026-03')).toBe('SarahConnor_Payslip_March2026.pdf');
    });

    it('handles empty employee name with fallback to Employee', () => {
      expect(generatePdfFilename('', '2025-10')).toBe('Employee_Payslip_October2025.pdf');
      expect(generatePdfFilename('   ', '2025-10')).toBe('Employee_Payslip_October2025.pdf');
    });

    it('strips special symbols cleanly', () => {
      expect(generatePdfFilename('John Doe (Senior)', '2025-10')).toBe('JohnDoeSenior_Payslip_October2025.pdf');
    });
  });

  describe('isFullCalendarMonth', () => {
    it('returns true for exact full calendar months including leap years', () => {
      expect(isFullCalendarMonth('2026-10-01', '2026-10-31')).toBe(true);
      expect(isFullCalendarMonth('2026-09-01', '2026-09-30')).toBe(true);
      expect(isFullCalendarMonth('2024-02-01', '2024-02-29')).toBe(true);
      expect(isFullCalendarMonth('2025-02-01', '2025-02-28')).toBe(true);
    });

    it('returns false for cutoff, partial, or multi-month ranges', () => {
      expect(isFullCalendarMonth('2026-10-01', '2026-10-30')).toBe(false);
      expect(isFullCalendarMonth('2024-02-01', '2024-02-28')).toBe(false);
      expect(isFullCalendarMonth('2026-09-15', '2026-10-14')).toBe(false);
      expect(isFullCalendarMonth('2025-10-01', '2026-10-31')).toBe(false);
      expect(isFullCalendarMonth('', '')).toBe(false);
    });
  });

  describe('formatPdfPayPeriod', () => {
    const basePayPeriod: PayPeriodDetails = {
      frequency: 'Monthly',
      salaryMonth: '2026-10',
      isCustomPeriod: false,
      customStartDate: '',
      customEndDate: '',
      payDateOption: 'last_day',
      customPayDate: '',
    };

    it('displays "Salary of Month [Month Name] [Year]" when mode is By Month', () => {
      expect(formatPdfPayPeriod(basePayPeriod)).toBe('Salary of Month October 2026');
      expect(
        formatPdfPayPeriod({
          ...basePayPeriod,
          salaryMonth: '2026-11',
        })
      ).toBe('Salary of Month November 2026');
    });

    it('displays the month label when a custom period spans a full calendar month', () => {
      expect(
        formatPdfPayPeriod({
          ...basePayPeriod,
          isCustomPeriod: true,
          customStartDate: '2026-11-01',
          customEndDate: '2026-11-30',
        })
      ).toBe('Salary of Month November 2026');
    });

    it('displays exact date range for a partial custom period', () => {
      expect(
        formatPdfPayPeriod({
          ...basePayPeriod,
          isCustomPeriod: true,
          customStartDate: '2026-11-01',
          customEndDate: '2026-11-15',
        })
      ).toBe('1st November 2026 – 15th November 2026');
    });

    it('displays exact date range when custom/cutoff period is not a full calendar month', () => {
      expect(
        formatPdfPayPeriod({
          ...basePayPeriod,
          isCustomPeriod: true,
          customStartDate: '2026-10-01',
          customEndDate: '2026-10-30',
        })
      ).toBe('1st October 2026 – 30th October 2026');
    });

    it('returns empty string when custom period dates are incomplete', () => {
      expect(
        formatPdfPayPeriod({
          ...basePayPeriod,
          isCustomPeriod: true,
          customStartDate: '',
          customEndDate: '',
        })
      ).toBe('');
    });
  });
});
