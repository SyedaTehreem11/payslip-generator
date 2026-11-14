import * as React from 'react';
import { PayslipData } from '../../types/payslip';
import { PayslipDocument } from './PayslipDocument';
import { Button } from '../ui/button';
import { parseYearMonth, MONTH_NAMES } from '../../utils/dateUtils';
import html2pdf from 'html2pdf.js';
import {
  Download,
  ArrowLeft,
  PlusCircle,
  Printer,
  FileCheck,
  Loader2,
  Sparkles,
} from 'lucide-react';

interface PayslipPreviewModalProps {
  data: PayslipData;
  onBackToEdit: () => void;
  onNewPayslip: () => void;
}

export const PayslipPreviewModal: React.FC<PayslipPreviewModalProps> = ({
  data,
  onBackToEdit,
  onNewPayslip,
}) => {
  const printDocRef = React.useRef<HTMLDivElement>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);
  const [downloadSuccess, setDownloadSuccess] = React.useState(false);

  const employeeName = data.employee.fullName
    ? data.employee.fullName.trim().replace(/[^a-zA-Z0-9]/g, '')
    : 'Employee';
  const { year, month } = parseYearMonth(data.payPeriod.salaryMonth);
  const monthYear = `${MONTH_NAMES[month - 1]}${year}`;
  const pdfFilename = `${employeeName}_Payslip_${monthYear}.pdf`;

  const handleDownloadPdf = async () => {
    if (!printDocRef.current) return;
    setIsGeneratingPdf(true);
    setDownloadSuccess(false);

    try {
      const opt = {
        margin:       0.2, // 0.2 inches margin
        filename:     `${employeeName}_Payslip_${monthYear}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
      };

      await html2pdf().set(opt).from(printDocRef.current).save();
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Failed to generate PDF. Please try again or use direct print.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col pb-16">
      {/* Sticky Action Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#EAE6DC] px-4 sm:px-8 py-3.5 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Back button & Title */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={onBackToEdit}
              className="gap-1.5 text-[#2D2D2D]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Edit</span>
            </Button>
            <div className="hidden sm:block h-5 w-px bg-[#EAE6DC]" />
            <div className="flex items-center gap-1.5 text-xs text-[#6B655B] truncate">
              <Sparkles className="h-3.5 w-3.5 text-[#B8860B]" />
              <span>PDF Target: </span>
              <span className="font-mono font-semibold text-[#2D2D2D] bg-[#F4F1EA] px-2 py-0.5 rounded-md border border-[#EAE6DC]">
                {pdfFilename}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
            <Button
              variant="secondary"
              size="sm"
              onClick={handlePrint}
              className="text-[#2D2D2D]"
            >
              <Printer className="h-4 w-4 text-[#8C8275]" />
              <span>Print</span>
            </Button>

            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="shadow-sm"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <FileCheck className="h-4 w-4 text-emerald-300" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="teal"
              size="sm"
              onClick={onNewPayslip}
              className="shadow-xs"
            >
              <PlusCircle className="h-4 w-4" />
              <span>New Payslip</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Preview Container */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-6">
        {downloadSuccess && (
          <div className="max-w-[760px] mx-auto mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-emerald-600" />
              <span>
                Successfully saved <strong>{pdfFilename}</strong>. You can now click "New Payslip" to generate the next one!
              </span>
            </div>
          </div>
        )}

        <div className="overflow-x-auto pb-8">
          <PayslipDocument data={data} innerRef={printDocRef} />
        </div>
      </main>
    </div>
  );
};
