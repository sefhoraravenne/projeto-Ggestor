
export function formatDateToDDMMYYYY(isoString: string): string {
  if (!isoString) {
    return '';
  }
  try {
    const date = new Date(isoString);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    return `${day}/${month}/${year}`;
  } catch (e) {
    console.error('Invalid date string for formatting:', isoString);
    return '';
  }
}

export function formatDateToISO(date: Date): string {
    // Sets to midday UTC
    date.setUTCHours(12, 0, 0, 0);
    return date.toISOString();
}

export function formatDateForInput(isoString: string): string {
    if (!isoString) return '';
    const date = new Date(isoString);
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
