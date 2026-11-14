import * as React from 'react';
import { PayslipData, CURRENCIES } from '../../types/payslip';
import {
  calculateNetPay,
  calculateGrossPay,
  formatCurrency,
  minutesToHours,
  parseAmount,
} from '../../utils/calculations';
import { getMonthDateRange, resolvePayDate } from '../../utils/dateUtils';
import { Button } from '../ui/button';
import {
  Eye,
  Building2,
  User,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface LivePreviewCardProps {
  data: PayslipData;
  onGenerate: () => void;
}

export const LivePreviewCard: React.FC<LivePreviewCardProps> = ({
  data,
  onGenerate,
}) => {
  const currencySymbol = CURRENCIES[data.salary.currency]?.symbol || '$';
  const currency = data.salary.currency;

  const grossPay = calculateGrossPay(data.salary);
  const netPay = calculateNetPay(data.salary);
  const advance = parseAmount(data.salary.advance);

  const monthRange = getMonthDateRange(data.payPeriod.salaryMonth);
  const paymentDate = resolvePayDate(
    data.payPeriod.payDateOption,
    data.payPeriod.salaryMonth,
    data.payPeriod.customPayDate
  );

  return (
    <div className="sticky top-20 rounded-2xl bg-white border border-slate-200/90 shadow-soft overflow-hidden">
      {/* Top Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-teal-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Live Preview Snapshot
          </span>
        </div>
        <span className="text-[10px] font-semibold bg-white/10 text-teal-300 px-2 py-0.5 rounded-full">
          Real-time
        </span>
      </div>

      {/* Snapshot Content */}
      <div className="p-5 space-y-4 text-xs">
        {/* Company & Employee Summary */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5 min-w-0">
            {data.company.logo ? (
              <img
                src={data.company.logo}
                alt="Logo"
                className="h-8 w-10 object-contain rounded border border-slate-100"
              />
            ) : (
              <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Building2 className="h-4 w-4" />
              </div>
            )}
            <div className="min-w-0">
              <p className="font-bold text-slate-900 truncate">
                {data.company.name || 'Company Name'}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {data.employee.fullName ? (
                  <span className="text-slate-700 font-medium">{data.employee.fullName}</span>
                ) : (
                  <span className="italic text-slate-400">No employee name entered</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Period & Payment Date */}
        <div className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-slate-500">Period:</span>
            <span className="font-semibold text-slate-800">{monthRange.formattedRange}</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-slate-500">Pay Date:</span>
            <span className="font-semibold text-teal-700">{paymentDate}</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-slate-500">Work Tracked:</span>
            <span className="font-semibold text-slate-800">
              {data.work.totalWorkFormat === 'minutes'
                ? data.work.totalMinutes
                  ? `${data.work.totalMinutes} mins (${minutesToHours(data.work.totalMinutes).shortFormatted})`
                  : '0 mins'
                : data.work.otherWorkValue || 'N/A'}
            </span>
          </div>
        </div>

        {/* Financial Highlights */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between text-slate-600">
            <span>Gross Earnings</span>
            <span className="font-medium">{formatCurrency(grossPay, currency)}</span>
          </div>
          {advance > 0 && (
            <div className="flex justify-between text-rose-600">
              <span>Advance Deducted</span>
              <span className="font-medium">-{formatCurrency(advance, currency)}</span>
            </div>
          )}
          <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
            <span className="font-bold text-slate-900 text-sm">Net Pay</span>
            <span className="font-extrabold text-indigo-700 text-lg">
              {formatCurrency(netPay, currency)}
            </span>
          </div>
        </div>

        {/* Generate CTA Button */}
        <div className="pt-3">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onGenerate}
            className="w-full justify-center shadow-soft hover:shadow-soft-lg gap-2 bg-indigo-600 hover:bg-indigo-700"
          >
            <Eye className="h-4 w-4" />
            <span>Generate Full Payslip</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 mt-2">
            <ShieldCheck className="h-3 w-3 text-teal-600" />
            <span>A4 PDF ready with custom filename format</span>
          </div>
        </div>
      </div>
    </div>
  );
};
