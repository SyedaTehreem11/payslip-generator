import * as React from 'react';
import { PayslipData, CURRENCIES } from '../../types/payslip';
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
import { Building2, Clock, Calendar } from 'lucide-react';

interface PayslipDocumentProps {
  data: PayslipData;
  innerRef?: React.RefObject<HTMLDivElement | null>;
}

export const PayslipDocument: React.FC<PayslipDocumentProps> = ({ data, innerRef }) => {
  const currencySymbol = CURRENCIES[data.salary.currency]?.symbol || '$';
  const currency = data.salary.currency;

  const grossPay = calculateGrossPay(data.salary);
  const netPay = calculateNetPay(data.salary);
  const advance = parseAmount(data.salary.advance);

  // Resolved dates
  const monthRange = getMonthDateRange(data.payPeriod.salaryMonth);
  const periodString = data.payPeriod.isCustomPeriod
    ? `${formatOrdinalDate(data.payPeriod.customStartDate)} – ${formatOrdinalDate(data.payPeriod.customEndDate)}`
    : monthRange.formattedRange;

  const paymentDate = resolvePayDate(
    data.payPeriod.payDateOption,
    data.payPeriod.salaryMonth,
    data.payPeriod.customPayDate
  );

  // Work durations
  const totalWorkDisplay =
    data.work.totalWorkFormat === 'minutes'
      ? data.work.totalMinutes
        ? `${data.work.totalMinutes} mins (${minutesToHours(data.work.totalMinutes).shortFormatted})`
        : '0 mins (0.00 hrs)'
      : data.work.otherWorkValue || 'N/A';

  const totalWorkLabel =
    data.work.totalWorkFormat === 'minutes'
      ? 'Total Work Duration'
      : data.work.otherWorkTitle || 'Other Work';

  const overtimeDisplay = data.work.hasOvertime
    ? data.work.overtimeFormat === 'minutes'
      ? data.work.overtimeMinutes
        ? `${data.work.overtimeMinutes} mins (${minutesToHours(data.work.overtimeMinutes).shortFormatted})`
        : '0 mins'
      : data.work.overtimeOther || 'Standard Overtime'
    : null;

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
      <div className="flex flex-row justify-between items-start gap-4 pb-3 mb-3 border-b border-[#EAE6DC]">
        {/* Company Info & Logo */}
        <div className="flex items-start gap-3 min-w-0 flex-1">
          {data.company.logo ? (
            <div className="h-12 w-20 flex items-center justify-center p-1 rounded-lg border border-[#EAE6DC] bg-white shadow-2xs overflow-hidden shrink-0">
              <img
                src={data.company.logo}
                alt={data.company.name || 'Company Logo'}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ) : (
            <div className="h-12 w-12 rounded-lg bg-[#FAF4E6] border border-[#E8D7B0] flex items-center justify-center text-[#B8860B] shrink-0">
              <Building2 className="h-6 w-6 stroke-1.5" />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {/* CRITICAL FIX: break-words so Company Name wraps instead of horizontal cut-off */}
            <h1 className="text-base font-bold text-[#2D2D2D] leading-tight break-words">
              {data.company.name || 'Company Name'}
            </h1>
            {data.company.address && (
              <p className="text-[11px] text-[#6B655B] whitespace-pre-line mt-0.5 leading-tight max-w-sm break-words">
                {data.company.address}
              </p>
            )}
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[10.5px] text-[#6B655B]">
              {data.company.taxNif && (
                <span className="break-all">
                  <strong className="text-[#2D2D2D]">Tax NIF:</strong> {data.company.taxNif}
                </span>
              )}
              {data.company.phone && (
                <span className="break-words">
                  <strong className="text-[#2D2D2D]">Tel:</strong> {data.company.phone}
                </span>
              )}
              {data.company.email && (
                <span className="break-all">
                  <strong className="text-[#2D2D2D]">Email:</strong> {data.company.email}
                </span>
              )}
            </div>
          </div>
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
            <p>
              <span className="text-[#8C8275]">Payment Date: </span>
              <strong className="text-[#2D2D2D]">{paymentDate}</strong>
            </p>
            <p>
              <span className="text-[#8C8275]">Frequency: </span>
              <span className="font-medium text-[#2D2D2D]">{data.payPeriod.frequency}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Information Cards (Employee, Period, Bank) */}
      <div className="grid grid-cols-3 gap-2.5 my-3">
        {/* Employee Info */}
        <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EAE6DC] overflow-hidden">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8C8275] block mb-1">
            Employee Details
          </span>
          {/* CRITICAL FIX: break-words so employee name never cuts off */}
          <p className="text-xs font-bold text-[#2D2D2D] break-words">
            {data.employee.fullName || 'Employee Full Name'}
          </p>
          {/* CRITICAL FIX: break-all so long email addresses wrap properly without horizontal clipping */}
          {data.employee.email ? (
            <p className="text-[10.5px] text-[#6B655B] mt-0.5 break-all">
              {data.employee.email}
            </p>
          ) : (
            <p className="text-[10px] text-[#9E988E] mt-0.5 italic">Email not provided</p>
          )}
        </div>

        {/* Pay Period Info */}
        <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EAE6DC] overflow-hidden">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8C8275] block mb-1">
            Pay Period
          </span>
          <p className="text-xs font-bold text-[#8B6508] leading-tight break-words">
            {periodString}
          </p>
          <p className="text-[10.5px] text-[#6B655B] mt-0.5 flex items-center gap-1">
            <Calendar className="h-3 w-3 text-[#8C8275] inline shrink-0" />
            <span className="break-words">Disbursed: <strong>{paymentDate}</strong></span>
          </p>
        </div>

        {/* Bank Details */}
        <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EAE6DC] overflow-hidden">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#8C8275] block mb-1">
            Disbursement Account
          </span>
          {/* CRITICAL FIX: break-words for Bank Name */}
          <p className="text-xs font-semibold text-[#2D2D2D] break-words">
            {data.bank.bankName || 'Bank Not Specified'}
          </p>
          {/* CRITICAL FIX: break-words for Beneficiary */}
          <p className="text-[10.5px] text-[#554F47] mt-0.5 break-words">
            {data.bank.beneficiaryName ? `A/C: ${data.bank.beneficiaryName}` : 'Beneficiary: —'}
          </p>
          {/* CRITICAL FIX: break-all for IBAN / Account Number so long sequences wrap to next line */}
          <p className="text-[10px] font-mono text-[#6B655B] mt-0.5 break-all">
            {data.bank.iban ? `IBAN: ${data.bank.iban}` : 'IBAN: —'}
          </p>
        </div>
      </div>

      {/* Work Summary Ribbon */}
      <div className="p-2.5 rounded-lg bg-[#FAF6EC] border border-[#E8D7B0] my-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Clock className="h-3.5 w-3.5 text-[#B8860B]" />
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-[#8B6508]">
            Attendance & Work Summary
          </h3>
        </div>
        <div className="grid grid-cols-4 gap-2 text-[10.5px]">
          <div>
            <span className="text-[#6B655B] block text-[10px]">{totalWorkLabel}</span>
            <span className="font-bold text-[#2D2D2D] text-xs mt-0.5 block break-words">
              {totalWorkDisplay}
            </span>
          </div>

          <div>
            <span className="text-[#6B655B] block text-[10px]">Overtime</span>
            <span className="font-bold text-[#2D2D2D] text-xs mt-0.5 block break-words">
              {overtimeDisplay || 'None'}
            </span>
          </div>

          <div>
            <span className="text-[#6B655B] block text-[10px]">Working Days</span>
            <span className="font-bold text-[#2D2D2D] text-xs mt-0.5 block">
              {data.work.workingDays ? `${data.work.workingDays} days` : '—'}
            </span>
          </div>

          <div>
            <span className="text-[#6B655B] block text-[10px]">Off Days</span>
            <span className="font-bold text-[#2D2D2D] text-xs mt-0.5 block">
              {data.work.offDays ? `${data.work.offDays} days` : '—'}
            </span>
          </div>
        </div>
      </div>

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
              <tr className="hover:bg-[#FAF9F6]/50">
                <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">Basic Salary</td>
                <td className="py-1.5 px-3 text-[#6B655B]">Regular Fixed</td>
                <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                  {formatCurrency(parseAmount(data.salary.basicSalary), currency)}
                </td>
              </tr>

              {/* Full-time Work Salary */}
              {(parseAmount(data.salary.fullTimeSalary) > 0 || data.salary.fullTimeSalary) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">Full-time Work Salary</td>
                  <td className="py-1.5 px-3 text-[#6B655B]">Standard Direct</td>
                  <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                    {formatCurrency(parseAmount(data.salary.fullTimeSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Overtime Work Salary */}
              {(parseAmount(data.salary.overtimeSalary) > 0 || data.salary.overtimeSalary) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">Overtime Work Salary</td>
                  <td className="py-1.5 px-3 text-[#6B655B]">Additional Hours</td>
                  <td className="py-1.5 px-3 text-right font-medium text-[#2D2D2D]">
                    {formatCurrency(parseAmount(data.salary.overtimeSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Other (with custom label) */}
              {(parseAmount(data.salary.otherAmount) > 0 || data.salary.otherAmount) && (
                <tr className="hover:bg-[#FAF9F6]/50">
                  <td className="py-1.5 px-3 font-medium text-[#2D2D2D] break-words">
                    {data.salary.otherLabel || 'Other Allowance'}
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

              {/* Deductions: Advance */}
              {advance > 0 && (
                <tr className="bg-rose-50/50 text-rose-800">
                  <td className="py-1.5 px-3 font-medium break-words">Advance Payment Deduction</td>
                  <td className="py-1.5 px-3 text-rose-600">Recovery / Advance</td>
                  <td className="py-1.5 px-3 text-right font-medium text-rose-700">
                    -{formatCurrency(advance, currency)}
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
            Total take-home disbursed for {data.employee.fullName || 'Employee'}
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
            <p className="text-[10px] text-[#8C8275]">Date: {paymentDate}</p>
          </div>
          <div>
            <div className="h-6 border-b border-dashed border-[#DCD5C5] mb-1.5"></div>
            <p className="font-semibold text-[#2D2D2D]">Employee Signature</p>
            <p className="text-[10px] text-[#8C8275]">Received & Confirmed</p>
          </div>
        </div>

        <div className="text-center text-[9px] text-[#8C8275] pt-2 border-t border-[#EAE6DC] flex flex-row items-center justify-between gap-2">
          <span>Official system-generated payslip generated via Payslip Generator Portal.</span>
          <span>Disbursement Date: {paymentDate}</span>
        </div>
      </div>
    </div>
  );
};
