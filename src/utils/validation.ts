/**
 * Indian mobile number validation helper (CM01.3-A01 / CM01.5-A01).
 *
 * Validates the raw trimmed string against a strict structural grammar
 * BEFORE any separator stripping so malformed, unbalanced, nested, or
 * empty parentheses and misplaced punctuation are always rejected.
 *
 * Accepted grammar:
 *  - Optional country-code prefix in exact well-formed form:
 *      +91, (+91), 91, or (91), optionally followed by a single space or hyphen
 *  - Valid 10-digit Indian mobile subscriber number starting with 6–9:
 *      either 10 contiguous digits or a 5 + 5 split separated by a single
 *      space or hyphen (never strips "91" from a 10-digit domestic number)
 *
 * Examples accepted:
 *  - 9876543210, 9123456789, 9198765432, 8123456789, 7123456789, 6123456789
 *  - +919876543210, 919876543210, +91 98765 43210, +91-91234-56789
 *  - (+91) 91987-65432, (+91)9876543210, 98765 43210, 98765-43210
 *
 * Examples rejected:
 *  - Empty/whitespace, unbalanced/nested/empty/arbitrary parentheses
 *  - Repeated or misplaced plus signs, wrong country codes, leading 0/00
 *  - Invalid leading digits (0–5), wrong digit counts, letters, symbols
 *  - Double spaces, double hyphens, tabs/newlines, leading/trailing hyphens
 */
const STRICT_INDIAN_MOBILE_GRAMMAR =
  /^(?:(?:\(\+91\)|\+91|\(91\)|91)[ -]?)?[6-9](?:\d{9}|\d{4}[ -]\d{5})$/;

export function normalizeIndianMobile(raw: string): string {
  if (typeof raw !== 'string') {
    return '';
  }

  const trimmed = raw.trim();
  if (!trimmed || !STRICT_INDIAN_MOBILE_GRAMMAR.test(trimmed)) {
    return '';
  }

  return trimmed.replace(/[ \-()]/g, '');
}

export function isValidIndianMobile(raw: string): boolean {
  if (typeof raw !== 'string') {
    return false;
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return false;
  }

  return STRICT_INDIAN_MOBILE_GRAMMAR.test(trimmed);
}

