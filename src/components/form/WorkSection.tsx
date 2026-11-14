import * as React from 'react';
import { WorkDetails } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Badge } from '../ui/badge';
import { minutesToHours } from '../../utils/calculations';
import { Briefcase, Clock, Calendar, Edit3, PlusCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

interface WorkSectionProps {
  data: WorkDetails;
  onChange: (details: WorkDetails) => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ data, onChange }) => {
  const handleUpdate = (patch: Partial<WorkDetails>) => {
    onChange({
      ...data,
      ...patch,
    });
  };

  const totalHourConversion = minutesToHours(data.totalMinutes);
  const overtimeHourConversion = minutesToHours(data.overtimeMinutes);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Briefcase className="h-4 w-4" />
          </div>
          Work Details
        </CardTitle>
        <CardDescription>
          Specify tracked work duration, shifts, overtime, and working schedule.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Total Work Format Toggle & Inputs */}
        <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Total Work Format
              </p>
              <p className="text-xs text-slate-500">
                Choose how work duration is measured for this period
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200 shadow-2xs">
              <button
                type="button"
                onClick={() => handleUpdate({ totalWorkFormat: 'minutes' })}
                className={cn(
                  'px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all',
                  data.totalWorkFormat === 'minutes'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                )}
              >
                Total Minutes
              </button>
              <button
                type="button"
                onClick={() => handleUpdate({ totalWorkFormat: 'other' })}
                className={cn(
                  'px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all',
                  data.totalWorkFormat === 'other'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                )}
              >
                Other Work
              </button>
            </div>
          </div>

          {/* Option A: Total Minutes */}
          {data.totalWorkFormat === 'minutes' ? (
            <div className="space-y-2">
              <Label htmlFor="totalMinutes">Total Minutes Worked</Label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="w-full sm:w-1/2">
                  <Input
                    id="totalMinutes"
                    type="number"
                    min="0"
                    step="any"
                    prefixNode={<Clock className="h-4 w-4" />}
                    placeholder="e.g. 8907"
                    value={data.totalMinutes}
                    onChange={(e) => handleUpdate({ totalMinutes: e.target.value })}
                  />
                </div>
                {/* Live hour conversion */}
                <div className="flex items-center">
                  <Badge
                    variant="teal"
                    className="py-1.5 px-3 text-xs font-medium bg-teal-50 text-teal-700 border-teal-200"
                  >
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    <span>{totalHourConversion.formatted}</span>
                  </Badge>
                </div>
              </div>
            </div>
          ) : (
            /* Option B: Other Work with Editable Title/Label */
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="otherWorkTitle" className="text-indigo-600">
                    <Edit3 className="h-3 w-3 mr-1 inline" />
                    Custom Label / Title (Editable)
                  </Label>
                  <Input
                    id="otherWorkTitle"
                    placeholder="e.g. Units Completed, Tasks Closed"
                    value={data.otherWorkTitle}
                    onChange={(e) => handleUpdate({ otherWorkTitle: e.target.value })}
                  />
                  <p className="mt-1 text-[11px] text-slate-400">
                    Rename this title to match your tracking (e.g. "Units Completed")
                  </p>
                </div>
                <div>
                  <Label htmlFor="otherWorkValue">Work Value / Description</Label>
                  <Input
                    id="otherWorkValue"
                    placeholder="e.g. 145 Units, 20 Deliverables"
                    value={data.otherWorkValue}
                    onChange={(e) => handleUpdate({ otherWorkValue: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Overtime Section */}
        <div className="p-4 rounded-xl border border-slate-200/80 bg-white space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4 text-indigo-600" />
                <span className="text-sm font-semibold text-slate-800">
                  Add Overtime
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Record extra hours or overtime deliverables worked this cycle
              </p>
            </div>
            <Switch
              checked={data.hasOvertime}
              onCheckedChange={(checked) => handleUpdate({ hasOvertime: checked })}
              id="overtime-toggle"
            />
          </div>

          {data.hasOvertime && (
            <div className="pt-3 border-t border-slate-100 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-600">Overtime Type:</span>
                <div className="inline-flex rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => handleUpdate({ overtimeFormat: 'minutes' })}
                    className={cn(
                      'px-3 py-1 text-xs font-medium rounded-md transition-all',
                      data.overtimeFormat === 'minutes'
                        ? 'bg-white text-indigo-700 shadow-2xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    )}
                  >
                    Overtime Minutes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleUpdate({ overtimeFormat: 'other' })}
                    className={cn(
                      'px-3 py-1 text-xs font-medium rounded-md transition-all',
                      data.overtimeFormat === 'other'
                        ? 'bg-white text-indigo-700 shadow-2xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    )}
                  >
                    Other
                  </button>
                </div>
              </div>

              {data.overtimeFormat === 'minutes' ? (
                <div className="space-y-2">
                  <Label htmlFor="overtimeMinutes">Overtime Minutes</Label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="w-full sm:w-1/2">
                      <Input
                        id="overtimeMinutes"
                        type="number"
                        min="0"
                        step="any"
                        prefixNode={<Clock className="h-4 w-4" />}
                        placeholder="e.g. 180"
                        value={data.overtimeMinutes}
                        onChange={(e) => handleUpdate({ overtimeMinutes: e.target.value })}
                      />
                    </div>
                    {/* Live overtime conversion */}
                    <div className="flex items-center">
                      <Badge
                        variant="teal"
                        className="py-1.5 px-3 text-xs font-medium bg-teal-50 text-teal-700 border-teal-200"
                      >
                        <Clock className="h-3.5 w-3.5 mr-1" />
                        <span>{overtimeHourConversion.formatted}</span>
                      </Badge>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="overtimeOther">Overtime Notes / Custom Value</Label>
                  <Input
                    id="overtimeOther"
                    placeholder="e.g. Weekend sprint on-call support (12 hrs)"
                    value={data.overtimeOther}
                    onChange={(e) => handleUpdate({ overtimeOther: e.target.value })}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Working Days & Off Days */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="workingDays">Working Days</Label>
            <Input
              id="workingDays"
              type="number"
              min="0"
              step="any"
              prefixNode={<Calendar className="h-4 w-4" />}
              placeholder="e.g. 22"
              value={data.workingDays}
              onChange={(e) => handleUpdate({ workingDays: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="offDays">Off Days</Label>
            <Input
              id="offDays"
              type="number"
              min="0"
              step="any"
              prefixNode={<Calendar className="h-4 w-4" />}
              placeholder="e.g. 8"
              value={data.offDays}
              onChange={(e) => handleUpdate({ offDays: e.target.value })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
