import * as React from 'react';
import { PayslipData, DraftItem } from './types/payslip';
import { createEmptyPayslip } from './types/defaults';
import { SAMPLE_PAYSLIP } from './types/sampleData';
import {
  getDrafts,
  saveDraft,
  deleteDraft,
  saveActiveFormState,
  loadActiveFormState,
  clearActiveFormState,
} from './utils/storage';

// Layout & UI Components
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { CompanySection } from './components/form/CompanySection';
import { EmployeeSection } from './components/form/EmployeeSection';
import { BankSection } from './components/form/BankSection';
import { WorkSection } from './components/form/WorkSection';
import { SalarySection } from './components/form/SalarySection';
import { PayPeriodSection } from './components/form/PayPeriodSection';
import { LivePreviewCard } from './components/preview/LivePreviewCard';
import { PayslipPreviewModal } from './components/preview/PayslipPreviewModal';
import { Button } from './components/ui/button';
import {
  Save,
  Eye,
  PlusCircle,
  Sparkles,
  AlertCircle,
  FileCheck2,
} from 'lucide-react';

export function App() {
  // State: current payslip data
  const [formData, setFormData] = React.useState<PayslipData>(() => {
    const saved = loadActiveFormState();
    return saved || createEmptyPayslip();
  });

  // State: drafts list
  const [drafts, setDrafts] = React.useState<DraftItem[]>(() => getDrafts());
  const [activeDraftId, setActiveDraftId] = React.useState<string | null>(formData.id);

  // UI state
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);
  const [showValidationErrors, setShowValidationErrors] = React.useState(false);
  const [saveToast, setSaveToast] = React.useState<string | null>(null);

  // Auto-persist active form state to localStorage on changes
  React.useEffect(() => {
    saveActiveFormState(formData);
  }, [formData]);

  // Toast auto-dismiss
  React.useEffect(() => {
    if (saveToast) {
      const timer = setTimeout(() => setSaveToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [saveToast]);

  // Actions
  const handleSaveDraft = () => {
    const result = saveDraft(formData);
    setDrafts(result.drafts);
    setActiveDraftId(result.savedItem.id);
    setSaveToast(`Draft saved for ${result.savedItem.employeeName || 'Employee'}`);
  };

  const handleDeleteDraft = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this draft?')) {
      const updated = deleteDraft(id);
      setDrafts(updated);
      if (activeDraftId === id) {
        setActiveDraftId(null);
      }
    }
  };

  const handleSelectDraft = (id: string) => {
    const target = drafts.find((d) => d.id === id);
    if (target) {
      setFormData(target.data);
      setActiveDraftId(target.id);
      setIsPreviewOpen(false);
      setShowValidationErrors(false);
      setSaveToast(`Loaded draft: ${target.employeeName}`);
    }
  };

  const handleNewPayslip = () => {
    const fresh = createEmptyPayslip();
    setFormData(fresh);
    setActiveDraftId(fresh.id);
    clearActiveFormState();
    setIsPreviewOpen(false);
    setShowValidationErrors(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadSample = () => {
    setFormData({
      ...SAMPLE_PAYSLIP,
      id: `payslip_${Date.now()}`,
    });
    setShowValidationErrors(false);
    setSaveToast('Loaded sample data with Ali Raza!');
  };

  const handleGenerate = () => {
    if (!formData.employee.fullName.trim()) {
      setShowValidationErrors(true);
      window.scrollTo({ top: 300, behavior: 'smooth' });
      alert('Please enter the Employee Full Name before generating the payslip.');
      return;
    }

    // Auto-save draft on generation
    handleSaveDraft();
    setIsPreviewOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If in Preview mode, show the full A4 printable preview screen
  if (isPreviewOpen) {
    return (
      <PayslipPreviewModal
        data={formData}
        onBackToEdit={() => setIsPreviewOpen(false)}
        onNewPayslip={handleNewPayslip}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#2D2D2D] font-sans flex">
      {/* Sidebar (Fixed on desktop, collapsible on mobile) */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        drafts={drafts}
        activeDraftId={activeDraftId}
        onSelectDraft={handleSelectDraft}
        onDeleteDraft={handleDeleteDraft}
        onNewPayslip={handleNewPayslip}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-80 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onSaveDraft={handleSaveDraft}
          onGenerate={handleGenerate}
          isSavedJustNow={Boolean(saveToast)}
          draftsCount={drafts.length}
        />

        {/* Notification Toast */}
        {saveToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#2D2D2D] text-white px-4 py-3 rounded-xl shadow-soft-lg flex items-center gap-2.5 text-xs font-medium animate-in fade-in slide-in-from-bottom-3 duration-200 border border-[#4A4A4A]">
            <FileCheck2 className="h-4 w-4 text-[#C5A059]" />
            <span>{saveToast}</span>
          </div>
        )}

        {/* Content Container */}
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Top Banner with Quick Sample action */}
          <div className="rounded-2xl bg-gradient-to-r from-[#2D2D2D] via-[#383126] to-[#1F1B14] text-white p-5 sm:p-6 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                  Payslip Studio
                </span>
                {/* Requirement 2: Simple badge that says "Unlimited Payslips" */}
                <span className="bg-white/10 text-[#F4E7C5] text-[10px] px-2 py-0.5 rounded-full font-semibold border border-white/10">
                  Unlimited Payslips
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Create & Export Clean PDF Payslips
              </h1>
              <p className="text-xs text-[#EAE6DC] max-w-xl">
                Unlimited generations, instant hour conversion, live currency formatting, and standard A4 PDF export.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleLoadSample}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-white/40 text-xs shadow-xs"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059] mr-1.5" />
                Try Sample Data
              </Button>
              <Button
                type="button"
                variant="teal"
                size="sm"
                onClick={handleNewPayslip}
                className="text-xs font-semibold shadow-xs"
              >
                <PlusCircle className="h-3.5 w-3.5 mr-1.5" />
                Fresh Form
              </Button>
            </div>
          </div>

          {/* Validation Banner if Full Name is missing */}
          {showValidationErrors && !formData.employee.fullName.trim() && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
              <div>
                <strong className="font-semibold block">Missing Required Field</strong>
                <span>Please fill in the Employee Full Name in Section 2 to generate the payslip.</span>
              </div>
            </div>
          )}

          {/* Two-Column Layout: Form (Left) & Live Preview (Right) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Form Column (Sections 1 through 6) */}
            <div className="xl:col-span-8 space-y-6">
              {/* Section 1: Company Details */}
              <CompanySection
                data={formData.company}
                onChange={(company) => setFormData((prev) => ({ ...prev, company }))}
              />

              {/* Section 2: Employee Details */}
              <EmployeeSection
                data={formData.employee}
                onChange={(employee) => setFormData((prev) => ({ ...prev, employee }))}
                showErrors={showValidationErrors}
              />

              {/* Section 3: Bank Details */}
              <BankSection
                data={formData.bank}
                onChange={(bank) => setFormData((prev) => ({ ...prev, bank }))}
              />

              {/* Section 4: Work Details */}
              <WorkSection
                data={formData.work}
                onChange={(work) => setFormData((prev) => ({ ...prev, work }))}
              />

              {/* Section 5: Salary Details (Currency Selector at very top) */}
              <SalarySection
                data={formData.salary}
                onChange={(salary) => setFormData((prev) => ({ ...prev, salary }))}
              />

              {/* Section 6: Pay Period & Pay Date */}
              <PayPeriodSection
                data={formData.payPeriod}
                onChange={(payPeriod) => setFormData((prev) => ({ ...prev, payPeriod }))}
              />

              {/* Bottom Actions Bar */}
              <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#EAE6DC] shadow-soft flex flex-col sm:flex-row items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleSaveDraft}
                  className="w-full sm:w-auto"
                >
                  <Save className="h-4 w-4 mr-2 text-[#8C8275]" />
                  Save as Draft
                </Button>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    onClick={handleGenerate}
                    className="w-full sm:w-auto shadow-soft font-semibold"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Generate Payslip Preview
                  </Button>
                </div>
              </div>
            </div>

            {/* Live Preview Column (Sticky on desktop) */}
            <div className="xl:col-span-4 space-y-6">
              <LivePreviewCard
                data={formData}
                onGenerate={handleGenerate}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
