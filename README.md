# Payslip Generator Portal

A modern, fast, client-side **Payslip Generator Portal** built with React, Vite, TypeScript, Tailwind CSS, shadcn/ui patterns, Lucide icons, and `html2pdf.js`.

---

## ✨ Features

- **No Backend, Unlimited Usage**: 100% private and runs completely in your browser. All draft and active state data is stored in `localStorage`.
- **Modern UI & Theme**:
  - Primary Indigo (`#4F46E5`), Accent Teal (`#14B8A6`), Background Light Gray (`#F8FAFC`).
  - Inter typography, smooth rounded-xl cards, and soft elevated shadows.
  - Fully responsive layout for mobile, tablet, and desktop.
- **Collapsible Sidebar**:
  - **"New Payslip"** primary action to start a fresh payslip cycle.
  - **Drafts Management**: Displays Employee Name, Month, Saved Timestamp, active indicator, and one-click Delete (trash).
- **Six Comprehensive Form Sections**:
  1. **Company Details**: Base64 logo upload (supports PNG/JPG/SVG/WEBP) with live preview and removal, Company Name, Address, Tax NIF, Phone, and Email.
  2. **Employee Details**: Required Full Name, optional Email.
  3. **Bank Details**: Bank Name, Beneficiary Name, IBAN / Account Number.
  4. **Work Details**:
     - Format toggle: **Total Minutes** (with live hour conversion, e.g. `8907 mins ≈ 148.45 hrs`) vs. **Other Work** (with an **editable custom label/title**, default *"Other Work"*).
     - Overtime toggle with format options (Minutes with live conversion OR free text).
     - Working Days and Off Days.
  5. **Salary Details**:
     - **Currency Selector at the very top**: PKR (₨), EUR (€), GBP (£), USD ($). Chosen symbol dynamically updates all numeric inputs and preview.
     - Basic Salary, Full-time Work Salary, Overtime Work Salary, Advance (deducted).
     - **Custom Allowance / Other** with an **editable label** (e.g. *"Bonus"*, *"Allowance"*, *"Commission"*).
     - **Net Pay Summary**: Auto-calculates `(Basic + Full-time + Overtime + Other) - Advance` with currency formatting and thousand separators.
  6. **Pay Period & Pay Date**:
     - Frequency dropdown: Monthly / Weekly.
     - Salary Period: Month dropdown with auto-calculated date range display (e.g. `1st October 2025 – 31st October 2025`) or Custom Date Range.
     - Pay Date dropdown: Exactly 6 options (1st of month, 5th of month, 10th of month, 15th of month, Last day of month, Custom date) with live resolved date display.
- **A4 Payslip Preview & PDF Generation**:
  - Corporate A4 document layout with logos, signature sections, tables, badges, and take-home callouts.
  - **PDF Export**: Uses `html2pdf.js` with exact filename format: `{EmployeeName}_Payslip_{MonthYear}.pdf` (e.g. `AliRaza_Payslip_October2025.pdf`).
  - Actions: **Download PDF**, **Direct Print**, **Back to Edit** (keeps data intact), and **New Payslip** (resets form).
- **Tested Pure Utilities**:
  - Net Pay calculation, live hour conversion, and date formatting with 19 Vitest unit tests.

---

## 🚀 Getting Started

### Development Server
```bash
npm run dev
```

### Run Unit Tests
```bash
npm test
```

### Production Build
```bash
npm run build
```
