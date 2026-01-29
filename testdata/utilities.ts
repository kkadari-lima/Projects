
import { createHash } from 'crypto';
import { faker } from '@faker-js/faker';

/**
 * Generates a pseudo-globally unique numeric string with a requested number of digits.
 * Uniqueness is achieved by hashing high-entropy material (time + pid + random),
 * then mapping into the desired numeric range using BigInt modulo arithmetic.
 *
 * @param digits number of digits required (e.g. 6..18). Recommended: 6 <= digits <= 18.
 * @param options.allowLeadingZeros if true, the result may start with '0' (default: false)
 * @returns numeric string of exactly `digits` characters
 */
export function pseudoGlobalDigits(
  digits: number,
  options: { allowLeadingZeros?: boolean } = {}
): string {
  const { allowLeadingZeros = false } = options;

  if (!Number.isInteger(digits) || digits < 1) {
    throw new Error(`'digits' must be a positive integer, got: ${digits}`);
  }

  // Build high-entropy base string
  const base = `${Date.now()}-${process.pid}-${faker.string.alphanumeric(16)}-${cryptoRandomSalt()}`;

  // SHA-256 hash → 32 bytes hex
  const hashHex = createHash('sha256').update(base).digest('hex');

  // Convert hash to BigInt
  const hashBig = BigInt('0x' + hashHex);

  // Compute range bounds based on digits
  // max = 10^digits
  const max = pow10BigInt(digits);

  if (allowLeadingZeros) {
    // Range: [0, 10^digits - 1], then pad with leading zeros to fixed length
    const value = hashBig % max; // 0..(10^digits - 1)
    const s = value.toString();
    return s.padStart(digits, '0');
  } else {
    // Range: [10^(digits-1), 10^digits - 1]  (no leading zero)
    if (digits === 1) {
      // For 1 digit, valid range is [1..9]
      const value = (hashBig % BigInt(9)) + BigInt(1);
      return value.toString(); // 1..9
    }
    const floor = pow10BigInt(digits - 1); // 10^(digits-1)
    const span = max - floor;              // 9 * 10^(digits-1)
    const value = (hashBig % span) + floor; // maps into [10^(d-1) .. 10^d - 1]
    return value.toString();
  }
}

/** Fast BigInt power-of-ten */
function pow10BigInt(n: number): bigint {
  // For up to ~18 we could also use Number -> BigInt safely, but this is general.
  let result = 1n;
  for (let i = 0; i < n; i++) result *= 10n;
  return result;
}

/** Adds extra entropy from crypto for better cross-process uniqueness */
function cryptoRandomSalt(): string {
  // Use Node's crypto.randomBytes to reduce any chance of correlation
  const { randomBytes } = require('crypto');
  return randomBytes(16).toString('hex');
}

export function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}