import * as React from 'react';
import { DraftItem } from '../../types/payslip';
import { Button } from '../ui/button';
import {
  PlusCircle,
  FileText,
  Trash2,
  Clock,
  User,
  Calendar,
  X,
  Sparkles,
  Layers,
} from 'lucide-react';
import { cn } from '../../utils/cn';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  drafts: DraftItem[];
  activeDraftId: string | null;
  onSelectDraft: (id: string) => void;
  onDeleteDraft: (id: string, e: React.MouseEvent) => void;
  onNewPayslip: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  drafts,
  activeDraftId,
  onSelectDraft,
  onDeleteDraft,
  onNewPayslip,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-50 w-72 sm:w-80 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-lg lg:shadow-none',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-soft">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight flex items-center gap-1.5">
                PayslipPortal
                <span className="text-[10px] font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded-full border border-teal-200/60">
                  FREE
                </span>
              </h1>
              <p className="text-xs text-slate-400">Client-Side Generator</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Primary "New Payslip" Button */}
        <div className="p-4 border-b border-slate-100">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={() => {
              onNewPayslip();
              onClose();
            }}
            className="w-full justify-center shadow-soft hover:shadow-soft-lg gap-2 text-sm"
          >
            <PlusCircle className="h-4 w-4" />
            <span>New Payslip</span>
          </Button>
        </div>

        {/* Drafts Section Header */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Layers className="h-3.5 w-3.5 text-indigo-500" />
            <span>Drafts</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
              {drafts.length}
            </span>
          </div>
          <span className="text-[10px] text-slate-400">Auto-saved locally</span>
        </div>

        {/* Drafts List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
          {drafts.length === 0 ? (
            <div className="text-center py-10 px-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 my-2">
              <Sparkles className="h-6 w-6 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-600">No Drafts Yet</p>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Click "Save as Draft" while editing to resume anytime.
              </p>
            </div>
          ) : (
            drafts.map((draft) => {
              const isActive = draft.id === activeDraftId;
              return (
                <div
                  key={draft.id}
                  onClick={() => {
                    onSelectDraft(draft.id);
                    onClose();
                  }}
                  className={cn(
                    'group relative p-3.5 rounded-xl border transition-all duration-150 cursor-pointer select-none text-left',
                    isActive
                      ? 'bg-indigo-50/70 border-indigo-200 shadow-2xs'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      {/* Employee Name */}
                      <p className="text-xs font-bold text-slate-800 truncate flex items-center gap-1.5">
                        <User className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">{draft.employeeName || 'Untitled Employee'}</span>
                      </p>

                      {/* Month */}
                      <p className="text-[11px] text-slate-600 mt-1 flex items-center gap-1.5 truncate">
                        <Calendar className="h-3 w-3 text-indigo-500 shrink-0" />
                        <span className="font-medium">{draft.month}</span>
                      </p>

                      {/* Saved Timestamp */}
                      <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1 truncate">
                        <Clock className="h-3 w-3 text-slate-300 shrink-0" />
                        <span>Saved: {draft.savedTimestamp}</span>
                      </p>
                    </div>

                    {/* Delete Icon (Trash) */}
                    <button
                      type="button"
                      title="Delete Draft"
                      onClick={(e) => onDeleteDraft(draft.id, e)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/60 text-[11px] text-slate-400 text-center">
          <p>Unlimited Generation • Client-Side Only</p>
        </div>
      </aside>
    </>
  );
};
