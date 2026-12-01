import { describe, it, expect } from 'vitest';
import {
  parseAmount,
  calculateGrossPay,
  calculateNetPay,
  minutesToHours,
  formatNumber,
  formatCurrency,
} from './calculations';

describe('calculations utility', () => {
  describe('parseAmount', () => {
    it('correctly parses numbers, strings, and handles commas', () => {
      expect(parseAmount(100)).toBe(100);
      expect(parseAmount('2,500.50')).toBe(2500.5);
      expect(parseAmount('  450  ')).toBe(450);
      expect(parseAmount('')).toBe(0);
      expect(parseAmount(null)).toBe(0);
      expect(parseAmount(undefined)).toBe(0);
      expect(parseAmount('invalid')).toBe(0);
    });
  });

  describe('calculateGrossPay', () => {
    it('sums Basic + Full-time + Overtime + Other', () => {
      const salary = {
        currency: 'USD' as const,
        basicSalary: '3000',
        fullTimeSalary: '1000',
        overtimeSalary: '500',
        advance: '200',
        otherLabel: 'Bonus',
        otherAmount: '300',
      };
      // Gross = 3000 + 1000 + 500 + 300 = 4800
      expect(calculateGrossPay(salary)).toBe(4800);
    });

    it('handles empty or missing values gracefully', () => {
      expect(calculateGrossPay({})).toBe(0);
      expect(calculateGrossPay({ basicSalary: '2000' })).toBe(2000);
    });
  });

  describe('calculateNetPay', () => {
    it('calculates Net Pay = (Basic + Full-time + Overtime + Other) - (Advance + Deductions)', () => {
      const salary = {
        currency: 'USD' as const,
        basicSalary: '3000',
        fullTimeSalary: '1000',
        overtimeSalary: '500',
        advance: '200',
        deductions: '150',
        otherLabel: 'Bonus',
        otherAmount: '300',
      };
      // Net = 4800 - (200 + 150) = 4450
      expect(calculateNetPay(salary)).toBe(4450);
    });

    it('calculates Net Pay correctly when deductions is omitted or empty', () => {
      const salary = {
        currency: 'USD' as const,
        basicSalary: '3000',
        fullTimeSalary: '1000',
        overtimeSalary: '500',
        advance: '200',
        otherLabel: 'Bonus',
        otherAmount: '300',
      };
      // Net = 4800 - 200 = 4600
      expect(calculateNetPay(salary)).toBe(4600);
    });

    it('works when advance and deductions are 0 or not provided', () => {
      const salary = {
        basicSalary: '5000',
        fullTimeSalary: '',
        overtimeSalary: '',
        advance: '',
        deductions: '',
        otherAmount: '',
      };
      expect(calculateNetPay(salary)).toBe(5000);
    });

    it('handles advance + deductions exceeding gross pay', () => {
      const salary = {
        basicSalary: '1000',
        advance: '800',
        deductions: '400',
      };
      expect(calculateNetPay(salary)).toBe(-200);
    });
  });

  describe('minutesToHours', () => {
    it('converts minutes to hours with 2 decimal precision (e.g. 8907 mins ≈ 148.45 hrs)', () => {
      const result = minutesToHours(8907);
      expect(result.hours).toBe(148.45);
      expect(result.formatted).toBe('8907 mins ≈ 148.45 hrs');
      expect(result.shortFormatted).toBe('148.45 hrs');
    });

    it('handles 0 and empty/negative values gracefully', () => {
      expect(minutesToHours(0).hours).toBe(0);
      expect(minutesToHours('').hours).toBe(0);
      expect(minutesToHours('-50').hours).toBe(0);
    });

    it('handles 60 minutes exactly', () => {
      const result = minutesToHours('60');
      expect(result.hours).toBe(1);
      expect(result.shortFormatted).toBe('1.00 hrs');
    });
  });

  describe('formatNumber and formatCurrency', () => {
    it('formats number with commas and 2 decimals', () => {
      expect(formatNumber(1250000.5)).toBe('1,250,000.50');
      expect(formatNumber(0)).toBe('0.00');
    });

    it('formats currency correctly for all 4 supported currencies', () => {
      expect(formatCurrency(4600, 'USD')).toBe('$4,600.00');
      expect(formatCurrency(4600, 'EUR')).toBe('€4,600.00');
      expect(formatCurrency(4600, 'GBP')).toBe('£4,600.00');
      expect(formatCurrency(4600, 'PKR')).toBe('₨4,600.00');
    });
  });
});
