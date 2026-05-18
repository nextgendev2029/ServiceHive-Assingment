/**
 * Formats a Date object or ISO string into a human-readable format.
 * Example: 'May 18, 2026' or 'May 18, 2026, 11:30 AM'
 */
export function formatDate(date: string | Date | undefined, includeTime: boolean = false): string {
  if (!date) return 'N/A';
  
  const d = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(d.getTime())) return 'N/A';

  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  };

  if (includeTime) {
    options.hour = '2-digit';
    options.minute = '2-digit';
  }

  return new Intl.DateTimeFormat('en-US', options).format(d);
}
