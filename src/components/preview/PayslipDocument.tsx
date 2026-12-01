import * as React from 'react';
import { PayslipData, CURRENCIES, LogoAlignment, LogoSize } from '../../types/payslip';
import {
  calculateNetPay,
  calculateGrossPay,
  formatCurrency,
  minutesToHours,
  parseAmount,
} from '../../utils/calculations';
import {
  getMonthDateRange,
  resolvePayDate,
  formatOrdinalDate,
} from '../../utils/dateUtils';
import { Clock, Calendar } from 'lucide-react';
import { cn } from '../../utils/cn';

interface PayslipDocumentProps {
  data: PayslipData;
  innerRef?: React.RefObject<HTMLDivElement | null>;
}

const LOGO_SIZE_CLASSES: Record<LogoSize, string> = {
  small: 'h-9 max-w-[90px]',
  medium: 'h-12 max-w-[140px]',
  large: 'h-16 max-w-[200px]',
};

const GRID_COLS_MAP: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
};

export const PayslipDocument: React.FC<PayslipDocumentProps> = ({ data, innerRef }) => {
  const currencySymbol = CURRENCIES[data.salary.currency]?.symbol || '$';
  const currency = data.salary.currency;

  const grossPay = calculateGrossPay(data.salary);
  const netPay = calculateNetPay(data.salary);
  const advance = parseAmount(data.salary.advance);
  const deductions = parseAmount(data.salary.deductions);

  // Logo customization
  const hasLogo = Boolean(data.company.logo);
  const logoAlignment: LogoAlignment = data.company.logoAlignment || 'left';
  const logoSize: LogoSize = data.company.logoSize || 'medium';
  const logoSizeClass = LOGO_SIZE_CLASSES[logoSize];

  // Optional company text checks
  const companyName = data.company.name?.trim() || '';
  const companyAddress = data.company.address?.trim() || '';
  const companyTaxNif = data.company.taxNif?.trim() || '';
  const companyPhone = data.company.phone?.trim() || '';
  const companyEmail = data.company.email?.trim() || '';
  const hasCompanyText = Boolean(
    companyName || companyAddress || companyTaxNif || companyPhone || companyEmail
  );

  // Optional employee email
  const employeeEmail = data.employee.email?.trim() || '';

  // Optional bank details
  const bankName = data.bank.bankName?.trim() || '';
  const beneficiaryName = data.bank.beneficiaryName?.trim() || '';
  const iban = data.bank.iban?.trim() || '';
  const hasBankDetails = Boolean(bankName || beneficiaryName || iban);

  // Resolved dates
  const monthRange = getMonthDateRange(data.payPeriod.salaryMonth);
  const hasCustomPeriodDates = Boolean(
    data.payPeriod.customStartDate && data.payPeriod.customEndDate
  );
  const periodString = data.payPeriod.isCustomPeriod
    ? hasCustomPeriodDates
      ? `${formatOrdinalDate(data.payPeriod.customStartDate)} – ${formatOrdinalDate(data.payPeriod.customEndDate)}`
      : ''
    : monthRange.formattedRange;

  const hasValidPayDate =
    data.payPeriod.payDateOption !== 'custom' || Boolean(data.payPeriod.customPayDate);
  const paymentDate = hasValidPayDate
    ? resolvePayDate(
        data.payPeriod.payDateOption,
        data.payPeriod.salaryMonth,
        data.payPeriod.customPayDate
      )
    : '';

  // Work summary items (only non-empty optional fields)
  const workSummaryItems: { label: string; value: string }[] = [];

  if (data.work.totalWorkFormat === 'minutes') {
    const mins = data.work.totalMinutes?.trim();
    if (mins) {
      workSummaryItems.push({
        label: 'Total Work Duration',
        value: `${mins} mins (${minutesToHours(mins).shortFormatted})`,
      });
    }
  } else {
    const otherVal = data.work.otherWorkValue?.trim();
    if (otherVal) {
      workSummaryItems.push({
        label: data.work.otherWorkTitle?.trim() || 'Other Work',
        value: otherVal,
      });
    }
  }

  if (data.work.hasOvertime) {
    if (data.work.overtimeFormat === 'minutes') {
      const otMins = data.work.overtimeMinutes?.trim();
      if (otMins) {
        workSummaryItems.push({
          label: 'Overtime',
          value: `${otMins} mins (${minutesToHours(otMins).shortFormatted})`,
        });
      }
    } else {
      const otOther = data.work.overtimeOther?.trim();
      if (otOther) {
        workSummaryItems.push({
          label: 'Overtime',
          value: otOther,
        });
      }
    }
  }

  if (data.work.workingDays?.trim()) {
    workSummaryItems.push({
      label: 'Working Days',
      value: `${data.work.workingDays.trim()} days`,
    });
  }

  if (data.work.offDays?.trim()) {
    workSummaryItems.push({
      label: 'Off Days',
      value: `${data.work.offDays.trim()} days`,
    });
  }

  const renderLogo = () => {
    if (!hasLogo) return null;
    return (
      <div className="flex items-center justify-center p-1 rounded-lg border border-[#EAE6DC] bg-white shadow-2xs overflow-hidden shrink-0">
        <img
          src={data.company.logo}
          alt={companyName || 'Company Logo'}
          className={cn(logoSizeClass, 'w-auto object-contain')}
        />
      </div>
    );
  };

  return (
    <div
      ref={innerRef}
      id="payslip-to-print"
      className="w-full max-w-[760px] mx-auto bg-white text-[#2D2D2D] p-5 sm:p-6 shadow-md rounded-xl border border-[#EAE6DC] print:shadow-none print:border-none print:p-0 print:max-w-none"
      style={{
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
        pageBreakInside: 'avoid',
        breakInside: 'avoid',
      }}
    >
      {/* Top Header / Branding */}
      <div className="pb-3 mb-3 border-b border-[#EAE6DC]">
        {/* When Logo Alignment is Center or Right, render Logo cleanly aligned in its own top row */}
        {hasLogo && logoAlignment !== 'left' && (
          <div
            className={cn(
              'w-full flex mb-2.5',
              logoAlignment === 'center' ? 'justify-center' : 'justify-end'
            )}
          >
            {renderLogo()}
          </div>
        )}

        <div className="flex flex-row justify-between items-start gap-4">
          {/* Company Info & Left-Aligned Logo */}
          <div className="flex items-start gap-3 min-w-0 flex-1">
            {hasLogo && logoAlignment === 'left' && renderLogo()}

            {hasCompanyText && (
              <div className="min-w-0 flex-1">
                {companyName && (
                  <h1 className="text-base font-bold text-[#2D2D2D] leading-tight break-words">
                    {companyName}
                  </h1>
                )}
                {companyAddress && (
                  <p className="text-[11px] text-[#6B655B] whitespace-pre-line mt-0.5 leading-tight max-w-sm break-words">
                    {companyAddress}
                  </p>
                )}
                {(companyTaxNif || companyPhone || companyEmail) && (
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[10.5px] text-[#6B655B]">
                    {companyTaxNif && (
                      <span className="break-all">
                        <strong className="text-[#2D2D2D]">Tax NIF:</strong> {companyTaxNif}
                      </span>
                    )}
                    {companyPhone && (
                      <span className="break-words">
                        <strong className="text-[#2D2D2D]">Tel:</strong> {companyPhone}
                      </span>
                    )}
                    {companyEmail && (
                      <span className="break-all">
                        <strong className="text-[#2D2D2D]">Email:</strong> {companyEmail}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Payslip Badge & Meta */}
          <div className="text-right shrink-0">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAF4E6] border border-[#E8D7B0] text-[#8B6508] text-[10px] font-bold uppercase tracking-wider mb-1">
              Official Payslip
            </span>
            <div className="text-[11px] text-[#6B655B] space-y-0.5">
              <p>
                <span className="text-[#8C8275]">Payslip ID: </span>
                <span className="font-mono font-medium text-[#2D2D2D]">
                  #{data.id.slice(-8).toUpperCase()}
                </span>
              </p>
              {paymentDate && (
                <p>
                  <span className="text-[#8C8275]">Payment Date: </span>
                  <strong className="text-[#2D2D2D]">{paymentDate}</strong>
                </p>
              )}
              <p>
                <span className="text-[#8C8275]">Frequency: </span>
                <span className="font-medium text-[#2D2D2D]">{data.payPeriod.frequency}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Information Cards (Employee, Period, Bank) */}
      <div
        className={cn(
          'grid gap-2.5 my-3',
          hasBankDetails ? 'grid-cols-3' : 'grid-cols-2'
        )}
      >
        {/* Employee Info */}
        <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EAE6DC] overflow-hidden">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8C8275] block mb-1">
            Employee Details
          </span>
          <p className="text-xs font-bold text-[#2D2D2D] break-words">
            {data.employee.fullName}
          </p>
          {employeeEmail && (
            <p className="text-[10.5px] text-[#6B655B] mt-0.5 break-all">
              {employeeEmail}
            </p>
          )}
        </div>

        {/* Pay Period Info */}
        <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EAE6DC] overflow-hidden">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8C8275] block mb-1">
            Pay Period
          </span>
          {periodString && (
            <p className="text-xs font-bold text-[#8B6508] leading-tight break-words">
              {periodString}
            </p>
          )}
          {paymentDate && (
            <p className="text-[10.5px] text-[#6B655B] mt-0.5 flex items-center gap-1">
              <Calendar className="h-3 w-3 text-[#8C8275] inline shrink-0" />
              <span className="break-words">
                Disbursed: <strong>{paymentDate}</strong>
              </span>
            </p>
          )}
        </div>

        {/* Bank Details (completely hidden if empty) */}
        {hasBankDetails && (
          <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EAE6DC] overflow-hidden">
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8C8275] block mb-1">
              Disbursement Account
            </span>
            {bankName && (
              <p className="text-xs font-semibold text-[#2D2D2D] break-words">
                {bankName}
              </p>
            )}
            {beneficiaryName && (
              <p className="text-[10.5px] text-[#554F47] mt-0.5 break-words">
                A/C: {beneficiaryName}
              </p>
            )}
            {iban && (
              <p className="text-[10px] font-mono text-[#6B655B] mt-0.5 break-all">
                IBAN: {iban}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Work Summary Ribbon (completely hidden if all optional work fields are empty) */}
      {workSummaryItems.length > 0 && (
        <div className="p-2.5 rounded-lg bg-[#FAF6EC] border border-[#E8D7B0] my-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Clock className="h-3.5 w-3.5 text-[#B8860B]" />
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#8B6508]">
              Attendance & Work Summary
            </h3>
          </div>
          <div className={cn('grid gap-2 text-[10.5px]', GRID_COLS_MAP[workSummaryItems.length])}>
            {workSummaryItems.map((item, idx) => (
              <div key={`${item.label}-${idx}`}>
                <span className="text-[#6B655B] block text-[10px] break-words">
                  {item.label}
                </span>
                <span className="font-bold text-[#2D2D2D] text-xs mt-0.5 block break-words">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Salary Breakdown Table */}
      <div className="my-3">
        <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#8C8275] mb-1.5">
          Compensation & Earnings Breakdown ({data.salary.currency})
        </h3>
        <div className="overflow-hidden rounded-lg border border-[#EAE6DC]">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="bg-[#FAF9F6] text-[#2D2D2D] font-semibold border-b border-[#EAE6DC]">
                <th className="py-1.5 px-3">Description</th>
                <th className="py-1.5 px-3">Category</th>
                <th className="py-1.5 px-3 text-right">Amount ({currencySymbol})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE6DC]">
              {/* Basic Salary */}
              {Boolean(data.salary.basicSalary?.trim()) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">
                    Basic Salary
                  </td>
                  <td className="py-1.5 px-3 text-[#6B655B]">Regular Fixed</td>
                  <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                    {formatCurrency(parseAmount(data.salary.basicSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Full-time Work Salary */}
              {Boolean(data.salary.fullTimeSalary?.trim()) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">
                    Full-time Work Salary
                  </td>
                  <td className="py-1.5 px-3 text-[#6B655B]">Standard Direct</td>
                  <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                    {formatCurrency(parseAmount(data.salary.fullTimeSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Overtime Work Salary */}
              {Boolean(data.salary.overtimeSalary?.trim()) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">
                    Overtime Work Salary
                  </td>
                  <td className="py-1.5 px-3 text-[#6B655B]">Additional Hours</td>
                  <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                    {formatCurrency(parseAmount(data.salary.overtimeSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Other (with custom label) */}
              {Boolean(data.salary.otherAmount?.trim()) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">
                    {data.salary.otherLabel?.trim() || 'Other Allowance'}
                  </td>
                  <td className="py-1.5 px-3 text-[#6B655B]">Allowance / Bonus</td>
                  <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                    {formatCurrency(parseAmount(data.salary.otherAmount), currency)}
                  </td>
                </tr>
              )}

              {/* Gross Earnings Total */}
              <tr className="bg-[#FAF9F6] font-semibold border-t border-[#EAE6DC]">
                <td colSpan={2} className="py-1.5 px-3 text-[#2D2D2D]">
                  Total Gross Earnings
                </td>
                <td className="py-1.5 px-3 text-right text-[#8B6508]">
                  {formatCurrency(grossPay, currency)}
                </td>
              </tr>

              {/* Advance Deduction */}
              {advance > 0 && (
                <tr className="bg-rose-50/50 text-rose-800">
                  <td className="py-1.5 px-3 font-medium break-words">
                    Advance Payment Deduction
                  </td>
                  <td className="py-1.5 px-3 text-rose-600">Recovery / Advance</td>
                  <td className="py-1.5 px-3 text-right font-medium text-rose-700">
                    -{formatCurrency(advance, currency)}
                  </td>
                </tr>
              )}

              {/* Deductions (NEW) */}
              {deductions > 0 && (
                <tr className="bg-rose-50/50 text-rose-800">
                  <td className="py-1.5 px-3 font-medium break-words">Deductions</td>
                  <td className="py-1.5 px-3 text-rose-600">Standard Deductions</td>
                  <td className="py-1.5 px-3 text-right font-medium text-rose-700">
                    -{formatCurrency(deductions, currency)}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Net Pay Callout */}
      <div className="my-3 p-3.5 rounded-xl bg-gradient-to-r from-[#2D2D2D] via-[#383126] to-[#1F1B14] text-white flex flex-row justify-between items-center gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold block">
            Net Salary Payable
          </span>
          <p className="text-[10px] text-[#EAE6DC] mt-0.5 break-words">
            Total take-home disbursed for {data.employee.fullName}
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-2xl font-black tracking-tight text-white block">
            {formatCurrency(netPay, currency)}
          </span>
          <span className="text-[10px] text-[#F4E7C5] font-medium">
            Paid in {CURRENCIES[currency]?.name || currency}
          </span>
        </div>
      </div>

      {/* Signatures / Footer */}
      <div className="pt-3 border-t border-[#EAE6DC] mt-3">
        <div className="grid grid-cols-2 gap-8 text-[11px] text-[#6B655B] mb-2">
          <div>
            <div className="h-6 border-b border-dashed border-[#DCD5C5] mb-1.5"></div>
            <p className="font-semibold text-[#2D2D2D]">Employer / Authorized Signature</p>
            {paymentDate && (
              <p className="text-[10px] text-[#8C8275]">Date: {paymentDate}</p>
            )}
          </div>
          <div>
            <div className="h-6 border-b border-dashed border-[#DCD5C5] mb-1.5"></div>
            <p className="font-semibold text-[#2D2D2D]">Employee Signature</p>
            <p className="text-[10px] text-[#8C8275]">Received & Confirmed</p>
          </div>
        </div>

        <div className="text-center text-[9px] text-[#8C8275] pt-2 border-t border-[#EAE6DC] flex flex-row items-center justify-between gap-2">
          <span>Official system-generated payslip generated via Payslip Generator Portal.</span>
          {paymentDate && <span>Disbursement Date: {paymentDate}</span>}
        </div>
      </div>
    </div>
  );
};
