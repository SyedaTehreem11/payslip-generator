import * as React from 'react';
import { SalaryDetails, Currency, CURRENCIES } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { calculateNetPay, calculateGrossPay, formatCurrency } from '../../utils/calculations';
import { DollarSign, Wallet, ArrowDownRight, Edit3 } from 'lucide-react';
import { cn } from '../../utils/cn';

interface SalarySectionProps {
  data: SalaryDetails;
  onChange: (details: SalaryDetails) => void;
}

export const SalarySection: React.FC<SalarySectionProps> = ({ data, onChange }) => {
  const currencySymbol = CURRENCIES[data.currency]?.symbol || '$';

  const handleUpdate = (patch: Partial<SalaryDetails>) => {
    onChange({
      ...data,
      ...patch,
    });
  };

  const netPay = calculateNetPay(data);
  const grossPay = calculateGrossPay(data);

  const currencyOptions: Currency[] = ['USD', 'EUR', 'GBP', 'PKR'];

  return (
    <Card className="border-[#EAE6DC]">
      <CardHeader>
        <CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF4E6] text-[#B8860B]">
            <DollarSign className="h-4 w-4" />
          </div>
          Salary Details & Compensation
        </CardTitle>
        <CardDescription>
          Specify earnings, advance, deductions, and configure currency.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* CRITICAL: Currency Selector at the VERY TOP of this section */}
        <div className="p-4 rounded-xl bg-white/70 border border-[#EAE6DC] space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-[#2D2D2D] uppercase tracking-wider flex items-center gap-1.5">
                <Wallet className="h-4 w-4 text-[#B8860B]" />
                Select Currency
              </span>
              <p className="text-xs text-[#6B655B]">
                This currency symbol will reflect on all salary fields and the generated payslip.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {currencyOptions.map((code) => {
                const config = CURRENCIES[code];
                const isSelected = data.currency === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleUpdate({ currency: code })}
                    className={cn(
                      'flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all duration-150',
                      isSelected
                        ? 'bg-[#B8860B] text-white border-[#B8860B] shadow-sm ring-2 ring-[#C5A059]/40'
                        : 'bg-white text-[#2D2D2D] border-[#DCD5C5] hover:bg-[#FAF9F6] hover:border-[#C5A059]'
                    )}
                  >
                    <span className="text-sm font-bold">{config.symbol}</span>
                    <span>{code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Salary Input Fields: Basic, Full-time, Overtime */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="basicSalary" optional>
              Basic Salary
            </Label>
            <Input
              id="basicSalary"
              type="number"
              min="0"
              step="any"
              prefixNode={<span className="font-bold text-[#8C8275]">{currencySymbol}</span>}
              placeholder="0.00"
              value={data.basicSalary}
              onChange={(e) => handleUpdate({ basicSalary: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="fullTimeSalary" optional>
              Full-time Work Salary
            </Label>
            <Input
              id="fullTimeSalary"
              type="number"
              min="0"
              step="any"
              prefixNode={<span className="font-bold text-[#8C8275]">{currencySymbol}</span>}
              placeholder="0.00"
              value={data.fullTimeSalary}
              onChange={(e) => handleUpdate({ fullTimeSalary: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="overtimeSalary" optional>
              Overtime Work Salary
            </Label>
            <Input
              id="overtimeSalary"
              type="number"
              min="0"
              step="any"
              prefixNode={<span className="font-bold text-[#8C8275]">{currencySymbol}</span>}
              placeholder="0.00"
              value={data.overtimeSalary}
              onChange={(e) => handleUpdate({ overtimeSalary: e.target.value })}
            />
          </div>
        </div>

        {/* Advance & Deductions (Side by Side) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {/* Advance */}
          <div>
            <Label htmlFor="advanceAmount" optional className="text-[#2D2D2D]">
              <ArrowDownRight className="h-3.5 w-3.5 text-amber-600 mr-1 inline" />
              Advance Payment (Deducted)
            </Label>
            <Input
              id="advanceAmount"
              type="number"
              min="0"
              step="any"
              prefixNode={<span className="font-bold text-[#8C8275]">{currencySymbol}</span>}
              placeholder="0.00"
              value={data.advance}
              onChange={(e) => handleUpdate({ advance: e.target.value })}
            />
            <p className="mt-1 text-[11px] text-[#7E776C]">
              Salary advance or loan repayment to be subtracted from gross earnings.
            </p>
          </div>

          {/* Deductions (NEW) */}
          <div>
            <Label htmlFor="deductionsAmount" optional className="text-[#2D2D2D]">
              <ArrowDownRight className="h-3.5 w-3.5 text-rose-600 mr-1 inline" />
              Deductions
            </Label>
            <Input
              id="deductionsAmount"
              type="number"
              min="0"
              step="any"
              prefixNode={<span className="font-bold text-[#8C8275]">{currencySymbol}</span>}
              placeholder="0.00"
              value={data.deductions ?? ''}
              onChange={(e) => handleUpdate({ deductions: e.target.value })}
            />
            <p className="mt-1 text-[11px] text-[#7E776C]">
              Taxes, insurance, unpaid leave, or other standard deductions.
            </p>
          </div>
        </div>

        {/* CRITICAL: Other with Editable Label */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="otherAmount" optional className="text-[#8B6508] mb-0">
              <Edit3 className="h-3 w-3 mr-1 inline" />
              Custom Allowance / Other
            </Label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <Input
                id="otherLabel"
                placeholder="Label e.g. Bonus, Allowance"
                value={data.otherLabel}
                onChange={(e) => handleUpdate({ otherLabel: e.target.value })}
                className="font-medium text-[#2D2D2D] bg-[#FAF9F6]"
                title="Editable Label"
              />
            </div>
            <div>
              <Input
                id="otherAmount"
                type="number"
                min="0"
                step="any"
                prefixNode={<span className="font-bold text-[#8C8275]">{currencySymbol}</span>}
                placeholder="0.00"
                value={data.otherAmount}
                onChange={(e) => handleUpdate({ otherAmount: e.target.value })}
              />
            </div>
          </div>
          <p className="text-[11px] text-[#7E776C]">
            You can rename this label (e.g. "Bonus", "Stipend", "Commission").
          </p>
        </div>

        {/* Net Pay Summary Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#2D2D2D] via-[#383126] to-[#1F1B14] p-5 text-white shadow-soft">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C5A059]">
                Net Pay Summary
              </span>
              <p className="text-xs text-[#EAE6DC]">
                Formula: (Basic + Full-time + Overtime + {data.otherLabel || 'Other'}) - (Advance + Deductions)
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[#DCD5C5]">
                <span>
                  Gross: <strong className="text-white">{formatCurrency(grossPay, data.currency)}</strong>
                </span>
                <span>•</span>
                <span>
                  Advance: <strong className="text-[#F4E7C5]">{formatCurrency(Number(data.advance) || 0, data.currency)}</strong>
                </span>
                <span>•</span>
                <span>
                  Deductions: <strong className="text-rose-300">{formatCurrency(Number(data.deductions) || 0, data.currency)}</strong>
                </span>
              </div>
            </div>

            <div className="sm:text-right bg-white/10 px-4 py-3 rounded-xl backdrop-blur-xs border border-white/10">
              <span className="text-xs text-[#F4E7C5] block font-medium">Take Home Amount</span>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {formatCurrency(netPay, data.currency)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
