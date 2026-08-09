/**
 * ID and order code generators using Web Crypto API.
 * Compatible with Cloudflare Workers runtime (no external nanoid dependency).
 */

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';
const ORDER_CODE_ALPHABET = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // excludes I, O to avoid confusion

/**
 * Generate a random string of given length from the provided alphabet
 * using crypto.getRandomValues for cryptographic randomness.
 */
function randomString(alphabet: string, length: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  let result = '';
  for (let i = 0; i < length; i++) {
    result += alphabet[bytes[i] % alphabet.length];
  }
  return result;
}

/**
 * Generate a prefixed ID like `ord_abc123def456`, `cus_xyz789ghi012`.
 * Uses 18 characters from a base-36 alphabet for ~93 bits of entropy.
 */
export function createId(prefix: string): string {
  return `${prefix}_${randomString(ALPHABET, 18)}`;
}

/**
 * Generate a short, human-friendly order code.
 * Format: 8 uppercase alphanumeric characters (excludes I, O to avoid confusion).
 * Example: "VF" prefix + 6 random chars → "VFHK3M7R"
 */
export function generateOrderCode(): string {
  return `VF${randomString(ORDER_CODE_ALPHABET, 6)}`;
}
