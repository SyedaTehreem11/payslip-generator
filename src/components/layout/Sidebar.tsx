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
          className="fixed inset-0 z-40 bg-[#1A1A1A]/40 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed top-0 bottom-0 left-0 z-50 w-72 sm:w-80 bg-[#FAF9F6] border-r border-[#EAE6DC] flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-lg lg:shadow-none',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-[#EAE6DC] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#B8860B] to-[#C5A059] flex items-center justify-center text-white shadow-soft">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-[#2D2D2D] leading-tight flex items-center gap-1.5">
                PayslipPortal
                <span className="text-[10px] font-bold text-[#8B6508] bg-[#FAF4E6] px-1.5 py-0.5 rounded-full border border-[#E8D7B0]">
                  PRO
                </span>
              </h1>
              <p className="text-xs text-[#7E776C]">Unlimited Payslips</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#7E776C] hover:text-[#2D2D2D] hover:bg-[#F4F1EA] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Primary "New Payslip" Button */}
        <div className="p-4 border-b border-[#EAE6DC]">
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
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6B655B]">
            <Layers className="h-3.5 w-3.5 text-[#B8860B]" />
            <span>Drafts</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full bg-[#EAE6DC] text-[#2D2D2D] text-[11px] font-semibold">
              {drafts.length}
            </span>
          </div>
          <span className="text-[10px] text-[#8C8275]">Auto-saved locally</span>
        </div>

        {/* Drafts List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
          {drafts.length === 0 ? (
            <div className="text-center py-10 px-4 rounded-xl border border-dashed border-[#DCD5C5] bg-white/60 my-2">
              <Sparkles className="h-6 w-6 text-[#C5A059] mx-auto mb-2" />
              <p className="text-xs font-semibold text-[#2D2D2D]">No Drafts Yet</p>
              <p className="text-[11px] text-[#7E776C] mt-1 leading-relaxed">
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
                      ? 'bg-white border-[#B8860B] shadow-sm ring-1 ring-[#C5A059]/40'
                      : 'bg-white border-[#EAE6DC] hover:border-[#C5A059] hover:bg-[#FDFBF7]'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      {/* Employee Name */}
                      <p className="text-xs font-bold text-[#2D2D2D] truncate flex items-center gap-1.5">
                        <User className="h-3 w-3 text-[#B8860B] shrink-0" />
                        <span className="truncate">{draft.employeeName || 'Untitled Employee'}</span>
                      </p>

                      {/* Month */}
                      <p className="text-[11px] text-[#554F47] mt-1 flex items-center gap-1.5 truncate">
                        <Calendar className="h-3 w-3 text-[#C5A059] shrink-0" />
                        <span className="font-medium">{draft.month}</span>
                      </p>

                      {/* Saved Timestamp */}
                      <p className="text-[10px] text-[#7E776C] mt-1.5 flex items-center gap-1 truncate">
                        <Clock className="h-3 w-3 text-[#9E988E] shrink-0" />
                        <span>Saved: {draft.savedTimestamp}</span>
                      </p>
                    </div>

                    {/* Delete Icon (Trash) */}
                    <button
                      type="button"
                      title="Delete Draft"
                      onClick={(e) => onDeleteDraft(draft.id, e)}
                      className="p-1.5 text-[#8C8275] hover:text-rose-700 rounded-lg hover:bg-rose-50 transition-colors shrink-0"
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
        <div className="p-4 border-t border-[#EAE6DC] bg-[#F4F1EA]/60 text-[11px] text-[#7E776C] text-center">
          <p>Unlimited Payslips • Client-Side Storage</p>
        </div>
      </aside>
    </>
  );
};
