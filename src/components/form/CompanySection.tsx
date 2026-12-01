import * as React from 'react';
import { CompanyDetails, LogoAlignment, LogoSize } from '../../types/payslip';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Select } from '../ui/select';
import { cn } from '../../utils/cn';
import {
  Building2,
  Upload,
  Trash2,
  Image as ImageIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from 'lucide-react';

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
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF4E6] text-[#B8860B]">
            <Building2 className="h-4 w-4" />
          </div>
          Company Details
        </CardTitle>
        <CardDescription>
          Enter your organization's legal name, registered address, and branding.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Logo Upload & Customization */}
        <div className="space-y-3">
          <Label optional>Company Logo</Label>
          <div className="flex flex-col gap-4 p-3.5 rounded-xl border border-dashed border-[#DCD5C5] bg-white/70 hover:bg-white transition-colors">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {data.logo ? (
                <div className="relative group flex items-center justify-center h-16 w-24 bg-white rounded-lg border border-[#EAE6DC] overflow-hidden shadow-xs shrink-0">
                  <img
                    src={data.logo}
                    alt="Company Logo Preview"
                    className="max-h-full max-w-full object-contain p-1"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center h-16 w-24 bg-[#FAF9F6] rounded-lg border border-[#EAE6DC] text-[#9E988E] shrink-0">
                  <ImageIcon className="h-6 w-6 stroke-1 text-[#C5A059]" />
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
                    className="bg-white hover:bg-[#FAF9F6]"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#6B655B]" />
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
                <p className="text-[11px] text-[#7E776C]">
                  Supports PNG, JPG, WEBP, SVG (stored safely in local storage)
                </p>
              </div>
            </div>

            {/* Logo Alignment & Size Controls */}
            <div className="pt-3 border-t border-[#EAE6DC] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Alignment: Left, Center, Right */}
              <div>
                <Label className="mb-1.5">Logo Alignment</Label>
                <div className="inline-flex w-full rounded-xl bg-[#FAF9F6] p-1 border border-[#DCD5C5] shadow-2xs">
                  {(
                    [
                      { value: 'left', label: 'Left', icon: AlignLeft },
                      { value: 'center', label: 'Center', icon: AlignCenter },
                      { value: 'right', label: 'Right', icon: AlignRight },
                    ] as const
                  ).map(({ value, label, icon: Icon }) => {
                    const currentAlignment = data.logoAlignment || 'left';
                    const isSelected = currentAlignment === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => handleFieldChange('logoAlignment', value as LogoAlignment)}
                        className={cn(
                          'flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all',
                          isSelected
                            ? 'bg-[#B8860B] text-white shadow-xs font-semibold'
                            : 'text-[#554F47] hover:text-[#2D2D2D] hover:bg-white'
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size: Small, Medium, Large */}
              <div>
                <Label htmlFor="logoSize" className="mb-1.5">
                  Logo Size
                </Label>
                <Select
                  id="logoSize"
                  value={data.logoSize || 'medium'}
                  onChange={(e) => handleFieldChange('logoSize', e.target.value as LogoSize)}
                  options={[
                    { value: 'small', label: 'Small' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'large', label: 'Large' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Company Name & Tax NIF */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="companyName" optional>
              Company Name
            </Label>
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
