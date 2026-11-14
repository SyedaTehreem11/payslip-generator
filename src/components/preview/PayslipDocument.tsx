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
      className="w-full max-w-[760px] mx-auto bg-white text-slate-800 p-6 shadow-md rounded-xl border border-slate-200 print:shadow-none print:border-none print:p-0 print:max-w-none"
      style={{
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
        pageBreakInside: 'avoid',
        breakInside: 'avoid',
      }}
    >
      {/* Top Header / Branding */}
      <div className="flex flex-row justify-between items-start gap-4 pb-3 mb-3 border-b border-slate-200">
        {/* Company Info & Logo */}
        <div className="flex items-start gap-3 min-w-0">
          {data.company.logo ? (
            <div className="h-12 w-20 flex items-center justify-center p-1 rounded-lg border border-slate-200 bg-white shadow-2xs overflow-hidden shrink-0">
              <img
                src={data.company.logo}
                alt={data.company.name || 'Company Logo'}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ) : (
            <div className="h-12 w-12 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
              <Building2 className="h-6 w-6 stroke-1.5" />
            </div>
          )}

          <div className="min-w-0">
            <h1 className="text-base font-bold text-slate-900 leading-tight truncate">
              {data.company.name || 'Company Name'}
            </h1>
            {data.company.address && (
              <p className="text-[11px] text-slate-500 whitespace-pre-line mt-0.5 leading-tight max-w-sm">
                {data.company.address}
              </p>
            )}
            <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[10.5px] text-slate-500">
              {data.company.taxNif && (
                <span>
                  <strong className="text-slate-700">Tax NIF:</strong> {data.company.taxNif}
                </span>
              )}
              {data.company.phone && (
                <span>
                  <strong className="text-slate-700">Tel:</strong> {data.company.phone}
                </span>
              )}
              {data.company.email && (
                <span>
                  <strong className="text-slate-700">Email:</strong> {data.company.email}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Payslip Badge & Meta */}
        <div className="text-right shrink-0">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/60 text-indigo-700 text-[10px] font-bold uppercase tracking-wider mb-1">
            Official Payslip
          </span>
          <div className="text-[11px] text-slate-500 space-y-0.5">
            <p>
              <span className="text-slate-400">Payslip ID: </span>
              <span className="font-mono font-medium text-slate-700">
                #{data.id.slice(-8).toUpperCase()}
              </span>
            </p>
            <p>
              <span className="text-slate-400">Payment Date: </span>
              <strong className="text-slate-800">{paymentDate}</strong>
            </p>
            <p>
              <span className="text-slate-400">Frequency: </span>
              <span className="font-medium text-slate-700">{data.payPeriod.frequency}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Information Cards (Employee, Period, Bank) */}
      <div className="grid grid-cols-3 gap-2.5 my-3">
        {/* Employee Info */}
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Employee Details
          </span>
          <p className="text-xs font-bold text-slate-900 truncate">
            {data.employee.fullName || 'Employee Full Name'}
          </p>
          {data.employee.email ? (
            <p className="text-[10.5px] text-slate-500 mt-0.5 truncate">{data.employee.email}</p>
          ) : (
            <p className="text-[10px] text-slate-400 mt-0.5 italic">Email not provided</p>
          )}
        </div>

        {/* Pay Period Info */}
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Pay Period
          </span>
          <p className="text-xs font-bold text-indigo-700 leading-tight">
            {periodString}
          </p>
          <p className="text-[10.5px] text-slate-500 mt-0.5 flex items-center gap-1">
            <Calendar className="h-3 w-3 text-slate-400 inline" />
            <span>Disbursed: <strong>{paymentDate}</strong></span>
          </p>
        </div>

        {/* Bank Details */}
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/70">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
            Disbursement Account
          </span>
          <p className="text-xs font-semibold text-slate-800 truncate">
            {data.bank.bankName || 'Bank Not Specified'}
          </p>
          <p className="text-[10.5px] text-slate-600 mt-0.5 truncate">
            {data.bank.beneficiaryName ? `A/C: ${data.bank.beneficiaryName}` : 'Beneficiary: —'}
          </p>
          <p className="text-[10px] font-mono text-slate-500 truncate mt-0.5">
            {data.bank.iban ? `IBAN: ${data.bank.iban}` : 'IBAN: —'}
          </p>
        </div>
      </div>

      {/* Work Summary Ribbon */}
      <div className="p-2.5 rounded-lg bg-teal-50/50 border border-teal-100 my-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <Clock className="h-3.5 w-3.5 text-teal-600" />
          <h3 className="text-[10px] font-bold uppercase tracking-wider text-teal-900">
            Attendance & Work Summary
          </h3>
        </div>
        <div className="grid grid-cols-4 gap-2 text-[10.5px]">
          <div>
            <span className="text-slate-500 block text-[10px]">{totalWorkLabel}</span>
            <span className="font-bold text-slate-900 text-xs mt-0.5 block truncate">
              {totalWorkDisplay}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">Overtime</span>
            <span className="font-bold text-slate-900 text-xs mt-0.5 block truncate">
              {overtimeDisplay || 'None'}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">Working Days</span>
            <span className="font-bold text-slate-900 text-xs mt-0.5 block">
              {data.work.workingDays ? `${data.work.workingDays} days` : '—'}
            </span>
          </div>

          <div>
            <span className="text-slate-500 block text-[10px]">Off Days</span>
            <span className="font-bold text-slate-900 text-xs mt-0.5 block">
              {data.work.offDays ? `${data.work.offDays} days` : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Salary Breakdown Table */}
      <div className="my-3">
        <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Compensation & Earnings Breakdown ({data.salary.currency})
        </h3>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="bg-slate-100/80 text-slate-700 font-semibold border-b border-slate-200">
                <th className="py-1.5 px-3">Description</th>
                <th className="py-1.5 px-3">Category</th>
                <th className="py-1.5 px-3 text-right">Amount ({currencySymbol})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* Basic Salary */}
              <tr className="hover:bg-slate-50/50">
                <td className="py-1.5 px-3 font-medium text-slate-800">Basic Salary</td>
                <td className="py-1.5 px-3 text-slate-500">Regular Fixed</td>
                <td className="py-1.5 px-3 text-right font-medium text-slate-900">
                  {formatCurrency(parseAmount(data.salary.basicSalary), currency)}
                </td>
              </tr>

              {/* Full-time Work Salary */}
              {(parseAmount(data.salary.fullTimeSalary) > 0 || data.salary.fullTimeSalary) && (
                <tr className="hover:bg-slate-50/50">
                  <td className="py-1.5 px-3 font-medium text-slate-800">Full-time Work Salary</td>
                  <td className="py-1.5 px-3 text-slate-500">Standard Direct</td>
                  <td className="py-1.5 px-3 text-right font-medium text-slate-900">
                    {formatCurrency(parseAmount(data.salary.fullTimeSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Overtime Work Salary */}
              {(parseAmount(data.salary.overtimeSalary) > 0 || data.salary.overtimeSalary) && (
                <tr className="hover:bg-slate-50/50">
                  <td className="py-1.5 px-3 font-medium text-slate-800">Overtime Work Salary</td>
                  <td className="py-1.5 px-3 text-slate-500">Additional Hours</td>
                  <td className="py-1.5 px-3 text-right font-medium text-slate-900">
                    {formatCurrency(parseAmount(data.salary.overtimeSalary), currency)}
                  </td>
                </tr>
              )}

              {/* Other (with custom label) */}
              {(parseAmount(data.salary.otherAmount) > 0 || data.salary.otherAmount) && (
                <tr className="hover:bg-slate-50/50">
                  <td className="py-1.5 px-3 font-medium text-slate-800">
                    {data.salary.otherLabel || 'Other Allowance'}
                  </td>
                  <td className="py-1.5 px-3 text-slate-500">Allowance / Bonus</td>
                  <td className="py-1.5 px-3 text-right font-medium text-slate-900">
                    {formatCurrency(parseAmount(data.salary.otherAmount), currency)}
                  </td>
                </tr>
              )}

              {/* Gross Earnings Total */}
              <tr className="bg-slate-50/70 font-semibold border-t border-slate-200">
                <td colSpan={2} className="py-1.5 px-3 text-slate-700">
                  Total Gross Earnings
                </td>
                <td className="py-1.5 px-3 text-right text-indigo-700">
                  {formatCurrency(grossPay, currency)}
                </td>
              </tr>

              {/* Deductions: Advance */}
              {advance > 0 && (
                <tr className="bg-rose-50/40 text-rose-900">
                  <td className="py-1.5 px-3 font-medium">Advance Payment Deduction</td>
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
      <div className="my-3 p-3.5 rounded-xl bg-gradient-to-r from-indigo-900 to-indigo-950 text-white flex flex-row justify-between items-center gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-indigo-200 font-semibold block">
            Net Salary Payable
          </span>
          <p className="text-[10px] text-indigo-300 mt-0.5">
            Total take-home disbursed for {data.employee.fullName || 'Employee'}
          </p>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black tracking-tight text-white block">
            {formatCurrency(netPay, currency)}
          </span>
          <span className="text-[10px] text-teal-300 font-medium">
            Paid in {CURRENCIES[currency]?.name || currency}
          </span>
        </div>
      </div>

      {/* Signatures / Footer */}
      <div className="pt-4 border-t border-slate-200 mt-4">
        <div className="grid grid-cols-2 gap-8 text-[11px] text-slate-500 mb-3">
          <div>
            <div className="h-7 border-b border-dashed border-slate-300 mb-1.5"></div>
            <p className="font-semibold text-slate-700">Employer / Authorized Signature</p>
            <p className="text-[10px] text-slate-400">Date: {paymentDate}</p>
          </div>
          <div>
            <div className="h-7 border-b border-dashed border-slate-300 mb-1.5"></div>
            <p className="font-semibold text-slate-700">Employee Signature</p>
            <p className="text-[10px] text-slate-400">Received & Confirmed</p>
          </div>
        </div>

        <div className="text-center text-[9.5px] text-slate-400 pt-2 border-t border-slate-100 flex flex-row items-center justify-between gap-2">
          <span>This is an official system-generated payslip generated via Payslip Generator Portal.</span>
          <span>Timestamp: {new Date().toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};
