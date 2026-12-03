import * as React from 'react';
import { PayslipData, CURRENCIES } from '../../types/payslip';
import {
  calculateNetPay,
  calculateGrossPay,
  formatCurrency,
  minutesToHours,
  parseAmount,
} from '../../utils/calculations';
import { formatPdfPayPeriod, resolvePayDate } from '../../utils/dateUtils';
import { Button } from '../ui/button';
import {
  Eye,
  Building2,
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
  const deductions = parseAmount(data.salary.deductions);

  const periodDisplay = formatPdfPayPeriod(data.payPeriod) || 'Select start and end dates';
  const paymentDate = resolvePayDate(
    data.payPeriod.payDateOption,
    data.payPeriod.salaryMonth,
    data.payPeriod.customPayDate
  );

  return (
    <div className="sticky top-20 rounded-2xl bg-[#FAF9F6] border border-[#EAE6DC] shadow-soft overflow-hidden">
      {/* Top Header */}
      <div className="p-4 bg-gradient-to-r from-[#2D2D2D] via-[#383126] to-[#1F1B14] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#C5A059]" />
          <span className="text-xs font-bold uppercase tracking-wider text-[#FAF4E6]">
            Live Preview Snapshot
          </span>
        </div>
        <span className="text-[10px] font-semibold bg-white/10 text-[#F4E7C5] px-2 py-0.5 rounded-full">
          Real-time
        </span>
      </div>

      {/* Snapshot Content */}
      <div className="p-5 space-y-4 text-xs">
        {/* Company & Employee Summary */}
        <div className="flex items-center justify-between pb-3 border-b border-[#EAE6DC]">
          <div className="flex items-center gap-2.5 min-w-0">
            {data.company.logo ? (
              <img
                src={data.company.logo}
                alt="Logo"
                className="h-8 w-10 object-contain rounded border border-[#EAE6DC]"
              />
            ) : (
              <div className="h-8 w-8 rounded-lg bg-[#FAF4E6] text-[#B8860B] flex items-center justify-center shrink-0">
                <Building2 className="h-4 w-4" />
              </div>
            )}
            <div className="min-w-0">
              {data.company.name.trim() && (
                <p className="font-bold text-[#2D2D2D] truncate">
                  {data.company.name}
                </p>
              )}
              <p className="text-[11px] text-[#7E776C] truncate">
                {data.employee.fullName ? (
                  <span className="text-[#2D2D2D] font-medium">{data.employee.fullName}</span>
                ) : (
                  <span className="italic text-[#9E988E]">No employee name entered</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Period & Payment Date */}
        <div className="space-y-1.5 p-3 rounded-xl bg-white/80 border border-[#EAE6DC]">
          <div className="flex justify-between items-start gap-2 text-[11px]">
            <span className="text-[#6B655B] shrink-0">Period:</span>
            <span className="font-semibold text-[#2D2D2D] text-right break-words">
              {periodDisplay}
            </span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[#6B655B]">Pay Date:</span>
            <span className="font-semibold text-[#8B6508]">{paymentDate}</span>
          </div>
          {data.bank.iban?.trim() && (
            <div className="flex justify-between items-start gap-2 text-[11px]">
              <span className="text-[#6B655B] shrink-0">IBAN / Account No:</span>
              <span className="font-mono font-semibold text-[#2D2D2D] text-right break-all">
                {data.bank.iban.trim()}
              </span>
            </div>
          )}
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[#6B655B]">Work Tracked:</span>
            <span className="font-semibold text-[#2D2D2D]">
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
          <div className="flex justify-between text-[#554F47]">
            <span>Gross Earnings</span>
            <span className="font-medium text-[#2D2D2D]">{formatCurrency(grossPay, currency)}</span>
          </div>
          {advance > 0 && (
            <div className="flex justify-between text-rose-700">
              <span>Advance Deducted</span>
              <span className="font-medium">-{formatCurrency(advance, currency)}</span>
            </div>
          )}
          {deductions > 0 && (
            <div className="flex justify-between text-rose-700">
              <span>Deductions</span>
              <span className="font-medium">-{formatCurrency(deductions, currency)}</span>
            </div>
          )}
          <div className="pt-2 border-t border-[#EAE6DC] flex justify-between items-baseline">
            <span className="font-bold text-[#2D2D2D] text-sm">Net Pay</span>
            <span className="font-extrabold text-[#B8860B] text-lg">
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
            className="w-full justify-center shadow-soft hover:shadow-soft-lg gap-2"
          >
            <Eye className="h-4 w-4" />
            <span>Generate Full Payslip</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#7E776C] mt-2">
            <ShieldCheck className="h-3 w-3 text-[#B8860B]" />
            <span>A4 PDF ready • Fits on 1 page</span>
          </div>
        </div>
      </div>
    </div>
  );
};
