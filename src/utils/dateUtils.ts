import { PayDateOption, PayPeriodDetails } from '../types/payslip';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Returns ordinal suffix for a number (1st, 2nd, 3rd, 4th, 11th, 21st, etc.)
 */
export function getOrdinalSuffix(day: number): string {
  if (day >= 11 && day <= 13) {
    return `${day}th`;
  }
  switch (day % 10) {
    case 1:
      return `${day}st`;
    case 2:
      return `${day}nd`;
    case 3:
      return `${day}rd`;
    default:
      return `${day}th`;
  }
}

/**
 * Parses a year-month string like "2025-10" into year and 1-based month
 */
export function parseYearMonth(ymStr: string): { year: number; month: number } {
  if (!ymStr) {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  }
  const parts = ymStr.split('-');
  if (parts.length >= 2) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    if (!isNaN(year) && !isNaN(month) && month >= 1 && month <= 12) {
      return { year, month };
    }
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
}

/**
 * Formats a Date object or YYYY-MM-DD into "1st October 2025"
 */
export function formatOrdinalDate(dateInput: Date | string): string {
  let date: Date;
  if (typeof dateInput === 'string') {
    // Handle YYYY-MM-DD safely without timezone shifts
    const parts = dateInput.split('-');
    if (parts.length === 3) {
      date = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    } else {
      date = new Date(dateInput);
    }
  } else {
    date = dateInput;
  }

  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }

  const day = date.getDate();
  const monthName = MONTH_NAMES[date.getMonth()];
  const year = date.getFullYear();

  return `${getOrdinalSuffix(day)} ${monthName} ${year}`;
}

/**
 * Calculates start and end of a given month
 */
export function getMonthDateRange(ymStr: string): {
  startDateStr: string;
  endDateStr: string;
  formattedRange: string;
  monthName: string;
  year: number;
} {
  const { year, month } = parseYearMonth(ymStr);
  const monthIndex = month - 1;
  const monthName = MONTH_NAMES[monthIndex];

  // Days in month: day 0 of next month is the last day of current month
  const lastDayNumber = new Date(year, month, 0).getDate();

  const formattedStart = `1st ${monthName} ${year}`;
  const formattedEnd = `${getOrdinalSuffix(lastDayNumber)} ${monthName} ${year}`;

  const pad = (n: number) => String(n).padStart(2, '0');
  const startDateStr = `${year}-${pad(month)}-01`;
  const endDateStr = `${year}-${pad(month)}-${pad(lastDayNumber)}`;

  return {
    startDateStr,
    endDateStr,
    formattedRange: `${formattedStart} – ${formattedEnd}`,
    monthName,
    year,
  };
}

/**
 * Resolves the actual date for pay date options:
 * 1st, 5th, 10th, 15th, last_day, custom
 */
export function resolvePayDate(
  payDateOption: PayDateOption,
  ymStr: string,
  customPayDate?: string
): string {
  if (payDateOption === 'custom') {
    if (!customPayDate) return 'Select custom date';
    return formatOrdinalDate(customPayDate);
  }

  const { year, month } = parseYearMonth(ymStr);
  const monthIndex = month - 1;
  const monthName = MONTH_NAMES[monthIndex];
  const lastDay = new Date(year, month, 0).getDate();

  switch (payDateOption) {
    case '1st':
      return `1st ${monthName} ${year}`;
    case '5th':
      return `5th ${monthName} ${year}`;
    case '10th':
      return `10th ${monthName} ${year}`;
    case '15th':
      return `15th ${monthName} ${year}`;
    case 'last_day':
      return `${getOrdinalSuffix(lastDay)} ${monthName} ${year}`;
    default:
      return `${getOrdinalSuffix(lastDay)} ${monthName} ${year}`;
  }
}

/**
 * Generates the list of months for the dropdown (from 1 year ago to 2 years ahead)
 */
export function getMonthsDropdownList(): { label: string; value: string }[] {
  const list: { label: string; value: string }[] = [];
  const currentYear = new Date().getFullYear();

  // Range: 2 years back to 2 years ahead
  for (let y = currentYear - 2; y <= currentYear + 2; y++) {
    for (let m = 0; m < 12; m++) {
      const monthNum = String(m + 1).padStart(2, '0');
      list.push({
        label: `${MONTH_NAMES[m]} ${y}`,
        value: `${y}-${monthNum}`,
      });
    }
  }

  return list;
}

/**
 * Generates the exact PDF filename format:
 * {EmployeeName}_Payslip_{MonthYear}.pdf
 * e.g., AliRaza_Payslip_October2025.pdf
 */
export function generatePdfFilename(employeeName: string, ymStr: string): string {
  // Remove non-alphanumeric chars for EmployeeName and trim spaces
  const cleanName = employeeName
    ? employeeName.trim().replace(/[^a-zA-Z0-9]/g, '')
    : 'Employee';
  
  const finalName = cleanName || 'Employee';

  const { year, month } = parseYearMonth(ymStr);
  const monthName = MONTH_NAMES[month - 1];
  const monthYear = `${monthName}${year}`;

  return `${finalName}_Payslip_${monthYear}.pdf`;
}

/**
 * Checks whether a YYYY-MM-DD start and end date span an exact full calendar month
 * (from the 1st day to the last day of that same month and year).
 */
export function isFullCalendarMonth(startDateStr: string, endDateStr: string): boolean {
  if (!startDateStr || !endDateStr) return false;

  const startParts = startDateStr.split('-').map((p) => parseInt(p, 10));
  const endParts = endDateStr.split('-').map((p) => parseInt(p, 10));

  if (startParts.length !== 3 || endParts.length !== 3) return false;
  if (startParts.some(isNaN) || endParts.some(isNaN)) return false;

  const [startYear, startMonth, startDay] = startParts;
  const [endYear, endMonth, endDay] = endParts;

  if (startYear !== endYear || startMonth !== endMonth) return false;
  if (startMonth < 1 || startMonth > 12) return false;

  const lastDayOfMonth = new Date(startYear, startMonth, 0).getDate();
  return startDay === 1 && endDay === lastDayOfMonth;
}

/**
 * Smart Pay Period formatting for PDF:
 * - If full calendar month: "Salary of Month [Month Name] [Year]" (e.g., "Salary of Month October 2026")
 * - If custom/cutoff period: exact date range (e.g., "1st October 2026 – 30th October 2026")
 */
export function formatPdfPayPeriod(payPeriod: PayPeriodDetails): string {
  if (!payPeriod.isCustomPeriod) {
    const { monthName, year } = getMonthDateRange(payPeriod.salaryMonth);
    return `Salary of Month ${monthName} ${year}`;
  }

  const { customStartDate, customEndDate } = payPeriod;
  if (!customStartDate || !customEndDate) {
    return '';
  }

  if (isFullCalendarMonth(customStartDate, customEndDate)) {
    const [yearStr, monthStr] = customStartDate.split('-');
    const year = parseInt(yearStr, 10);
    const monthIndex = parseInt(monthStr, 10) - 1;
    const monthName = MONTH_NAMES[monthIndex];
    return `Salary of Month ${monthName} ${year}`;
  }

  return `${formatOrdinalDate(customStartDate)} – ${formatOrdinalDate(customEndDate)}`;
}
