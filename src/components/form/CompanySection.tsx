import * as React from 'react';
import { CompanyDetails } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Building2, Upload, Trash2, Image as ImageIcon } from 'lucide-react';

interface CompanySectionProps {
  data: CompanyDetails;
  onChange: (details: CompanyDetails) => void;
}

export const CompanySection: React.FC<CompanySectionProps> = ({ data, onChange }) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFieldChange = (field: keyof CompanyDetails, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (e.g. 2MB max for clean localStorage storage)
    if (file.size > 3 * 1024 * 1024) {
      alert('Logo file size is too large. Please select an image under 3MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        handleFieldChange('logo', base64);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    handleFieldChange('logo', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Building2 className="h-4 w-4" />
          </div>
          Company Details
        </CardTitle>
        <CardDescription>
          Enter your organization's legal name, registered address, and branding.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Logo Upload */}
        <div>
          <Label>Company Logo</Label>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 hover:bg-slate-50 transition-colors">
            {data.logo ? (
              <div className="relative group flex items-center justify-center h-16 w-24 bg-white rounded-lg border border-slate-200 overflow-hidden shadow-xs shrink-0">
                <img
                  src={data.logo}
                  alt="Company Logo Preview"
                  className="max-h-full max-w-full object-contain p-1"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center h-16 w-24 bg-white rounded-lg border border-slate-200 text-slate-400 shrink-0">
                <ImageIcon className="h-6 w-6 stroke-1 text-slate-300" />
              </div>
            )}

            <div className="flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  id="logo-upload"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-white hover:bg-slate-100"
                >
                  <Upload className="h-3.5 w-3.5 text-slate-600" />
                  {data.logo ? 'Change Logo' : 'Upload Logo'}
                </Button>

                {data.logo && (
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={handleRemoveLogo}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </Button>
                )}
              </div>
              <p className="text-[11px] text-slate-400">
                Supports PNG, JPG, WEBP, SVG (stored safely in local storage)
              </p>
            </div>
          </div>
        </div>

        {/* Company Name & Tax NIF */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="companyName">Company Name</Label>
            <Input
              id="companyName"
              placeholder="e.g. Apex Global Technologies Ltd."
              value={data.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="companyTaxNif">Tax NIF / Registration No.</Label>
            <Input
              id="companyTaxNif"
              placeholder="e.g. B-12345678 or US-EIN-987654"
              value={data.taxNif}
              onChange={(e) => handleFieldChange('taxNif', e.target.value)}
            />
          </div>
        </div>

        {/* Company Address */}
        <div>
          <Label htmlFor="companyAddress">Company Address</Label>
          <Textarea
            id="companyAddress"
            placeholder="e.g. Suite 400, Innovation Tower, Tech Park, City, Country"
            value={data.address}
            onChange={(e) => handleFieldChange('address', e.target.value)}
            rows={2}
          />
        </div>

        {/* Company Phone & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="companyPhone">Company Phone</Label>
            <Input
              id="companyPhone"
              type="tel"
              placeholder="e.g. +1 (555) 019-2834"
              value={data.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="companyEmail">Company Email</Label>
            <Input
              id="companyEmail"
              type="email"
              placeholder="e.g. payroll@apextechnologies.com"
              value={data.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
