/**
 * Money utilities — format VND, parse VND strings
 */

/**
 * Format a number to VND string with dot as thousands separator and đ suffix.
 * Examples:
 *   formatVND(150000) → "150.000đ"
 *   formatVND(0) → "0đ"
 *   formatVND(-50000) → "-50.000đ"
 */
export function formatVND(amount: number): string {
  if (!Number.isFinite(amount)) return '0đ';
  const isNegative = amount < 0;
  const abs = Math.abs(Math.round(amount));
  const formatted = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return isNegative ? `-${formatted}đ` : `${formatted}đ`;
}

/**
 * Parse a VND string back to number.
 * Removes dots (thousands separator), đ suffix, spaces, and currency symbols.
 * Returns 0 for invalid/unparseable strings.
 * Examples:
 *   parseVND("150.000đ") → 150000
 *   parseVND("0đ") → 0
 *   parseVND("-50.000đ") → -50000
 *   parseVND("invalid") → 0
 */
export function parseVND(str: string): number {
  if (typeof str !== 'string') return 0;
  // Remove spaces, đ suffix, and dots (thousands separator)
  const cleaned = str.trim().replace(/\s/g, '').replace(/đ$/i, '').replace(/\./g, '');
  if (cleaned === '' || cleaned === '-') return 0;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

/**
 * Legacy: Format using Intl.NumberFormat (full currency format with ₫ symbol).
 */
export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(amount);
}

/**
 * Legacy: Coerce unknown value to a positive integer money amount.
 */
export function toMoney(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
}
