/**
 * Indian mobile number validation helper (CM01.3-A01).
 *
 * Accepts:
 *  - 10-digit domestic numbers beginning with 6–9 (including those starting with 91, e.g. 9123456789, 9198765432)
 *  - +91 country-code prefixed numbers followed by a valid 10-digit mobile number
 *  - 12-digit numbers with a leading 91 country code followed by a valid 10-digit mobile number
 *  - Common formatting separators: spaces, hyphens, and parentheses
 *
 * Rejects invalid lengths, letters/unexpected symbols, invalid leading digits,
 * mismatched country codes, and malformed plus signs.
 * Never strips "91" from a valid 10-digit domestic mobile number.
 */
const ALLOWED_RAW_PHONE_CHARS = /^[+\d\s\-()]+$/;
const INDIAN_MOBILE_PATTERN = /^(?:\+91|91)?[6-9]\d{9}$/;

export function normalizeIndianMobile(raw: string): string {
  return raw.trim().replace(/[\s\-()]/g, '');
}

export function isValidIndianMobile(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || !ALLOWED_RAW_PHONE_CHARS.test(trimmed)) {
    return false;
  }

  const normalized = normalizeIndianMobile(trimmed);
  return INDIAN_MOBILE_PATTERN.test(normalized);
}
