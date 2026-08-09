/**
 * Chuẩn hoá số điện thoại: loại bỏ khoảng trắng, ký tự phi số
 * (ngoại trừ dấu + ở đầu).
 * Ví dụ: "0912 345 678" → "0912345678"
 *         "+84 912-345-678" → "+84912345678"
 */
export function normalizePhone(raw: string): string {
  const trimmed = raw.trim()
  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/[^\d]/g, '')
  return hasPlus ? `+${digits}` : digits
}
