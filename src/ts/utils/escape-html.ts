/** Characters that have a special meaning in HTML and their safe form. */
const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Makes user input safe to insert into HTML.
 * @param text - Text that may contain HTML characters
 * @returns The text with all HTML characters escaped
 */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}
