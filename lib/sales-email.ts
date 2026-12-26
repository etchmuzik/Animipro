// ─── Sales email links ───────────────────────────────────────────────────────
//
// The site is a static export with no backend, so orders, enquiries and
// applications open the visitor's own email app with the details filled in.
// Nothing is sent until the visitor presses send there.

export const SALES_EMAIL = 'sales@animipro.online'

/** Trim a form value, cap its length, and show a dash when it is empty. */
export function field(value: string, max = 120): string {
  // Array.from keeps emoji whole; half of one would make encodeURIComponent throw.
  return Array.from(value.trim()).slice(0, max).join('') || '-'
}

/** Build a mailto link to the sales address. Lines are joined with CRLF. */
export function salesMailto(subject: string, lines: string[]): string {
  const body = lines.join('\n').replace(/\r?\n/g, '\r\n')
  return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
