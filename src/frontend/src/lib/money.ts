/**
 * Parses a price string to a number, handling empty strings and invalid input.
 * Returns null if the input is invalid.
 */
export function parsePrice(value: string): number | null {
  if (!value || value.trim() === '') {
    return null;
  }

  const parsed = parseFloat(value);
  
  if (isNaN(parsed) || !isFinite(parsed)) {
    return null;
  }

  return parsed;
}

/**
 * Formats a number as currency (USD).
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
