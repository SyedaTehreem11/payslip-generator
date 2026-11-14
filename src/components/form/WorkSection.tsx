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
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF4E6] text-[#B8860B]">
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
        <div className="p-4 rounded-xl bg-white/70 border border-[#EAE6DC] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#2D2D2D] uppercase tracking-wider">
                Total Work Format
              </p>
              <p className="text-xs text-[#6B655B]">
                Choose how work duration is measured for this period
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-[#FAF9F6] p-1 border border-[#DCD5C5] shadow-2xs">
              <button
                type="button"
                onClick={() => handleUpdate({ totalWorkFormat: 'minutes' })}
                className={cn(
                  'px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all',
                  data.totalWorkFormat === 'minutes'
                    ? 'bg-[#B8860B] text-white shadow-xs font-semibold'
                    : 'text-[#554F47] hover:text-[#2D2D2D] hover:bg-white'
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
                    ? 'bg-[#B8860B] text-white shadow-xs font-semibold'
                    : 'text-[#554F47] hover:text-[#2D2D2D] hover:bg-white'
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
                    className="py-1.5 px-3 text-xs font-medium bg-[#FAF4E6] text-[#8B6508] border-[#E8D7B0]"
                  >
                    <Clock className="h-3.5 w-3.5 mr-1 text-[#B8860B]" />
                    <span>{totalHourConversion.formatted}</span>
                  </Badge>
                </div>
              </div>
            </div>
          ) : (
            /* Option B: Other Work with Editable Title/Label (PRESERVED) */
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="otherWorkTitle" className="text-[#8B6508]">
                    <Edit3 className="h-3 w-3 mr-1 inline" />
                    Custom Label / Title (Editable)
                  </Label>
                  <Input
                    id="otherWorkTitle"
                    placeholder="e.g. Units Completed, Tasks Closed"
                    value={data.otherWorkTitle}
                    onChange={(e) => handleUpdate({ otherWorkTitle: e.target.value })}
                  />
                  <p className="mt-1 text-[11px] text-[#7E776C]">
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
        <div className="p-4 rounded-xl border border-[#EAE6DC] bg-white/70 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4 text-[#B8860B]" />
                <span className="text-sm font-semibold text-[#2D2D2D]">
                  Add Overtime
                </span>
              </div>
              <p className="text-xs text-[#6B655B]">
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
            <div className="pt-3 border-t border-[#EAE6DC] space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#554F47]">Overtime Type:</span>
                <div className="inline-flex rounded-lg bg-[#FAF9F6] p-1 border border-[#DCD5C5]">
                  <button
                    type="button"
                    onClick={() => handleUpdate({ overtimeFormat: 'minutes' })}
                    className={cn(
                      'px-3 py-1 text-xs font-medium rounded-md transition-all',
                      data.overtimeFormat === 'minutes'
                        ? 'bg-[#B8860B] text-white shadow-2xs font-semibold'
                        : 'text-[#554F47] hover:text-[#2D2D2D]'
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
                        ? 'bg-[#B8860B] text-white shadow-2xs font-semibold'
                        : 'text-[#554F47] hover:text-[#2D2D2D]'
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
                        className="py-1.5 px-3 text-xs font-medium bg-[#FAF4E6] text-[#8B6508] border-[#E8D7B0]"
                      >
                        <Clock className="h-3.5 w-3.5 mr-1 text-[#B8860B]" />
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
