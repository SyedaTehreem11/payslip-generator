import * as React from 'react';
import { PayPeriodDetails, PayFrequency, PayDateOption } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select } from '../ui/select';
import {
  getMonthDateRange,
  resolvePayDate,
  getMonthsDropdownList,
  formatOrdinalDate,
} from '../../utils/dateUtils';
import { CalendarDays, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

interface PayPeriodSectionProps {
  data: PayPeriodDetails;
  onChange: (details: PayPeriodDetails) => void;
}

export const PayPeriodSection: React.FC<PayPeriodSectionProps> = ({ data, onChange }) => {
  const handleUpdate = (patch: Partial<PayPeriodDetails>) => {
    onChange({
      ...data,
      ...patch,
    });
  };

  const monthsList = React.useMemo(() => getMonthsDropdownList(), []);
  const monthRangeInfo = getMonthDateRange(data.salaryMonth);
  const resolvedPaymentDate = resolvePayDate(
    data.payDateOption,
    data.salaryMonth,
    data.customPayDate
  );

  const customRangeFormatted =
    data.customStartDate && data.customEndDate
      ? `${formatOrdinalDate(data.customStartDate)} – ${formatOrdinalDate(data.customEndDate)}`
      : 'Select start and end dates';

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF4E6] text-[#B8860B]">
            <CalendarDays className="h-4 w-4" />
          </div>
          Pay Period & Pay Date
        </CardTitle>
        <CardDescription>
          Configure the payroll frequency, active cycle interval, and disbursement date.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Pay Frequency */}
          <div>
            <Label htmlFor="payFrequency">Pay Frequency</Label>
            <Select
              id="payFrequency"
              value={data.frequency}
              onChange={(e) => handleUpdate({ frequency: e.target.value as PayFrequency })}
              options={[
                { value: 'Monthly', label: 'Monthly' },
                { value: 'Weekly', label: 'Weekly' },
              ]}
            />
          </div>

          {/* Salary Month / Period Mode */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <Label className="mb-0">Salary Period Mode</Label>
              <div className="flex items-center text-xs gap-1.5">
                <button
                  type="button"
                  onClick={() => handleUpdate({ isCustomPeriod: false })}
                  className={cn(
                    'px-2.5 py-1 rounded-md transition-all',
                    !data.isCustomPeriod
                      ? 'bg-[#FAF4E6] text-[#8B6508] font-semibold border border-[#E8D7B0]'
                      : 'text-[#6B655B] hover:text-[#2D2D2D]'
                  )}
                >
                  By Month
                </button>
                <button
                  type="button"
                  onClick={() => handleUpdate({ isCustomPeriod: true })}
                  className={cn(
                    'px-2.5 py-1 rounded-md transition-all',
                    data.isCustomPeriod
                      ? 'bg-[#FAF4E6] text-[#8B6508] font-semibold border border-[#E8D7B0]'
                      : 'text-[#6B655B] hover:text-[#2D2D2D]'
                  )}
                >
                  Custom Range
                </button>
              </div>
            </div>

            {!data.isCustomPeriod ? (
              <div className="space-y-2">
                <Select
                  id="salaryMonth"
                  value={data.salaryMonth}
                  onChange={(e) => handleUpdate({ salaryMonth: e.target.value })}
                  options={monthsList}
                />
                {/* Auto-display date range below month */}
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FAF4E6] border border-[#E8D7B0] text-xs text-[#8B6508]">
                  <Clock className="h-3.5 w-3.5 text-[#B8860B] shrink-0" />
                  <span>
                    Auto-calculated Period:{' '}
                    <strong className="font-semibold text-[#6B4E06]">{monthRangeInfo.formattedRange}</strong>
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[11px] font-medium text-[#6B655B] block mb-1">
                      Start Date
                    </span>
                    <Input
                      type="date"
                      value={data.customStartDate}
                      onChange={(e) => handleUpdate({ customStartDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-[#6B655B] block mb-1">
                      End Date
                    </span>
                    <Input
                      type="date"
                      value={data.customEndDate}
                      onChange={(e) => handleUpdate({ customEndDate: e.target.value })}
                    />
                  </div>
                </div>
                {/* Auto-display custom date range */}
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FAF4E6] border border-[#E8D7B0] text-xs text-[#8B6508]">
                  <Clock className="h-3.5 w-3.5 text-[#B8860B] shrink-0" />
                  <span>
                    Custom Period:{' '}
                    <strong className="font-semibold text-[#6B4E06]">{customRangeFormatted}</strong>
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pay Date Dropdown - EXACTLY 6 Options (PRESERVED) */}
        <div className="pt-3 border-t border-[#EAE6DC]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="payDateOption">Pay Date</Label>
              <Select
                id="payDateOption"
                value={data.payDateOption}
                onChange={(e) => handleUpdate({ payDateOption: e.target.value as PayDateOption })}
                options={[
                  { value: '1st', label: '1. 1st of month' },
                  { value: '5th', label: '2. 5th of month' },
                  { value: '10th', label: '3. 10th of month' },
                  { value: '15th', label: '4. 15th of month' },
                  { value: 'last_day', label: '5. Last day of month' },
                  { value: 'custom', label: '6. Custom date' },
                ]}
              />

              {/* Custom Date Picker if 6. Custom date selected */}
              {data.payDateOption === 'custom' && (
                <div className="mt-3">
                  <Label htmlFor="customPayDateInput">Select Custom Pay Date</Label>
                  <Input
                    id="customPayDateInput"
                    type="date"
                    value={data.customPayDate}
                    onChange={(e) => handleUpdate({ customPayDate: e.target.value })}
                  />
                </div>
              )}
            </div>

            {/* Display the resolved actual date below dropdown */}
            <div className="flex flex-col justify-end">
              <div className="p-3.5 rounded-xl bg-[#FAF4E6] border border-[#E8D7B0] text-[#8B6508]">
                <span className="text-[11px] font-semibold text-[#8B6508] uppercase tracking-wider block">
                  Resolved Payment Date
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <CheckCircle2 className="h-4 w-4 text-[#B8860B] shrink-0" />
                  <span className="text-sm font-bold text-[#553E05]">
                    {resolvedPaymentDate}
                  </span>
                </div>
                <p className="text-[11px] text-[#7E6018] mt-1">
                  This exact date will appear on the printed payslip as the disbursement date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
