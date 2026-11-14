import { DraftItem, PayslipData } from '../types/payslip';

const DRAFTS_KEY = 'payslip_generator_drafts_v1';
const CURRENT_ACTIVE_KEY = 'payslip_generator_active_v1';

export function getDrafts(): DraftItem[] {
  try {
    const raw = localStorage.getItem(DRAFTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to parse drafts from localStorage', err);
    return [];
  }
}

export function saveDraft(data: PayslipData): { drafts: DraftItem[]; savedItem: DraftItem } {
  const drafts = getDrafts();
  const employeeName = data.employee.fullName.trim() || 'Untitled Employee';
  const month = data.payPeriod.salaryMonth || 'Unknown Month';
  const now = new Date();
  
  // Format saved timestamp e.g. "Nov 14, 2026, 3:45 PM"
  const savedTimestamp = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const existingIndex = drafts.findIndex((d) => d.id === data.id);
  const draftItem: DraftItem = {
    id: data.id,
    employeeName,
    month,
    savedTimestamp,
    data: {
      ...data,
      updatedAt: now.toISOString(),
    },
  };

  let updatedDrafts: DraftItem[];
  if (existingIndex >= 0) {
    updatedDrafts = [...drafts];
    updatedDrafts[existingIndex] = draftItem;
  } else {
    updatedDrafts = [draftItem, ...drafts];
  }

  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(updatedDrafts));
  } catch (err) {
    console.error('Failed to save drafts to localStorage', err);
  }

  return { drafts: updatedDrafts, savedItem: draftItem };
}

export function deleteDraft(id: string): DraftItem[] {
  const drafts = getDrafts();
  const filtered = drafts.filter((d) => d.id !== id);
  try {
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.error('Failed to delete draft from localStorage', err);
  }
  return filtered;
}

export function getDraftById(id: string): PayslipData | null {
  const drafts = getDrafts();
  const match = drafts.find((d) => d.id === id);
  return match ? match.data : null;
}

export function saveActiveFormState(data: PayslipData): void {
  try {
    localStorage.setItem(CURRENT_ACTIVE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save active form state', err);
  }
}

export function loadActiveFormState(): PayslipData | null {
  try {
    const raw = localStorage.getItem(CURRENT_ACTIVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
}

export function clearActiveFormState(): void {
  try {
    localStorage.removeItem(CURRENT_ACTIVE_KEY);
  } catch (err) {
    // Ignore
  }
}
