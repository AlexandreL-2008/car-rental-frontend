import type { DateValue } from '../modules/rentals/types';

export function formatDate(value: DateValue | null | undefined): string {
  if (!value) return 'N/A';

  if (Array.isArray(value)) {
    const [year, month, day] = value;
    if (!year || !month || !day) return 'N/A';
    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return String(value);
  }

  return parsed.toISOString().slice(0, 10);
}