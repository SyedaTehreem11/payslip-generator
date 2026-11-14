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
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 py-3 transition-all">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile Menu Toggle & Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden focus:outline-none focus:ring-2 focus:ring-indigo-200"
            aria-label="Open navigation sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">
                Payslip Generator
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200/80 px-2 py-0.5 rounded-full">
                <Sparkles className="h-3 w-3" />
                No Backend • Unlimited
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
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
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span className="text-emerald-700 font-semibold">Saved!</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4 text-slate-500" />
                <span>Save as Draft</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onGenerate}
            className="shadow-soft hover:shadow-soft-lg gap-2 text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-700 font-semibold"
          >
            <Eye className="h-4 w-4" />
            <span>Generate Payslip</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
