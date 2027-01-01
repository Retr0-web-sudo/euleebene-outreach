/** Serialize spreadsheet data as text without interpreting user input as formulae. */
export function csvCell(value: unknown): string {
  if (value === null || value === undefined) return "";
  let text = value instanceof Date ? value.toISOString() : String(value);
  // Quoting a cell alone does not prevent formula execution in spreadsheets.
  // Prefix user-controlled string cells that start with a formula marker
  // (including after leading whitespace); this also preserves phone numbers
  // beginning with a + when opened in common spreadsheet applications.
  if (typeof value === "string" && (/^[\s\uFEFF]*[=+\-@]/u.test(text) || /^[\t\r\n]/.test(text))) {
    text = "'" + text;
  }
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}
