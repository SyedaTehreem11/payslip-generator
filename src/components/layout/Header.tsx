import * as React from 'react';
import { Button } from '../ui/button';
import { Menu, Save, Eye, CheckCircle2, Sparkles } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  onSaveDraft: () => void;
  onGenerate: () => void;
  isSavedJustNow: boolean;
  draftsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  onSaveDraft,
  onGenerate,
  isSavedJustNow,
  draftsCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#EAE6DC] px-4 sm:px-6 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Toggle & Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-[#4A4A4A] hover:text-[#2D2D2D] hover:bg-[#F4F1EA] lg:hidden focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
            aria-label="Open navigation sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-[#2D2D2D] tracking-tight">
                Payslip Generator
              </h2>
              {/* Requirement 2: Simple badge that says "Unlimited Payslips" */}
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B6508] bg-[#FAF4E6] border border-[#E8D7B0] px-2.5 py-0.5 rounded-full">
                <Sparkles className="h-3 w-3 text-[#B8860B]" />
                Unlimited Payslips
              </span>
            </div>
            <p className="text-xs text-[#6B655B] hidden sm:block">
              Fill in company, employee, work & salary details to generate an A4 PDF payslip.
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onSaveDraft}
            className="shadow-2xs text-xs sm:text-sm"
          >
            {isSavedJustNow ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">Saved!</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4 text-[#8C8275]" />
                <span>Save as Draft</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onGenerate}
            className="shadow-soft hover:shadow-soft-lg gap-2 text-xs sm:text-sm font-semibold"
          >
            <Eye className="h-4 w-4" />
            <span>Generate Payslip</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
