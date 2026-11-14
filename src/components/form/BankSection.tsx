import * as React from 'react';
import { BankDetails } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Landmark, CreditCard, UserCheck } from 'lucide-react';

interface BankSectionProps {
  data: BankDetails;
  onChange: (details: BankDetails) => void;
}

export const BankSection: React.FC<BankSectionProps> = ({ data, onChange }) => {
  const handleFieldChange = (field: keyof BankDetails, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Landmark className="h-4 w-4" />
          </div>
          Bank Details
        </CardTitle>
        <CardDescription>
          Payment disbursement and banking account information for employee salary transfer.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="bankName">Bank Name</Label>
            <Input
              id="bankName"
              prefixNode={<Landmark className="h-4 w-4" />}
              placeholder="e.g. Standard Chartered / Chase"
              value={data.bankName}
              onChange={(e) => handleFieldChange('bankName', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="beneficiaryName">Beneficiary Name</Label>
            <Input
              id="beneficiaryName"
              prefixNode={<UserCheck className="h-4 w-4" />}
              placeholder="e.g. Ali Raza"
              value={data.beneficiaryName}
              onChange={(e) => handleFieldChange('beneficiaryName', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="bankIban">IBAN / Account Number</Label>
            <Input
              id="bankIban"
              prefixNode={<CreditCard className="h-4 w-4" />}
              placeholder="e.g. PK36SCBL0000001123456701"
              value={data.iban}
              onChange={(e) => handleFieldChange('iban', e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
