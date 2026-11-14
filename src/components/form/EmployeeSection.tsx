import * as React from 'react';
import { EmployeeDetails } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { User, Mail } from 'lucide-react';

interface EmployeeSectionProps {
  data: EmployeeDetails;
  onChange: (details: EmployeeDetails) => void;
  showErrors?: boolean;
}

export const EmployeeSection: React.FC<EmployeeSectionProps> = ({
  data,
  onChange,
  showErrors,
}) => {
  const isNameMissing = showErrors && !data.fullName.trim();

  return (
    <Card className={isNameMissing ? 'border-rose-300 ring-2 ring-rose-100' : ''}>
      <CardHeader>
        <CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <User className="h-4 w-4" />
          </div>
          Employee Details
        </CardTitle>
        <CardDescription>
          Identify the recipient of this payslip. Full name is required for generation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="employeeFullName" required>
              Employee Full Name
            </Label>
            <Input
              id="employeeFullName"
              placeholder="e.g. Ali Raza"
              value={data.fullName}
              onChange={(e) => onChange({ ...data, fullName: e.target.value })}
              className={isNameMissing ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}
            />
            {isNameMissing && (
              <p className="mt-1 text-xs text-rose-500 font-medium">
                Employee full name is required
              </p>
            )}
          </div>
          <div>
            <Label htmlFor="employeeEmail" optional>
              Employee Email
            </Label>
            <Input
              id="employeeEmail"
              type="email"
              prefixNode={<Mail className="h-4 w-4" />}
              placeholder="e.g. ali.raza@example.com (optional)"
              value={data.email}
              onChange={(e) => onChange({ ...data, email: e.target.value })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
