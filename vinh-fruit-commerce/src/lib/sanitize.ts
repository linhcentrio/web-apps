/**
 * HTML sanitizer — allowlist-based tag filtering for product descriptions.
 * Lightweight regex-based implementation suitable for Cloudflare Workers (no DOM dependency).
 */

/** Tags allowed in sanitized output */
const ALLOWED_TAGS = new Set(['p', 'b', 'i', 'strong', 'em', 'ul', 'ol', 'li', 'a', 'br']);

/** Attributes allowed per tag (only `a` gets `href`) */
const ALLOWED_ATTRS: Record<string, Set<string>> = {
  a: new Set(['href']),
};

/** Pattern matching event handler attributes (onclick, onerror, onload, etc.) */
const EVENT_HANDLER_RE = /\s+on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]*)/gi;

/** Pattern matching any HTML attribute */
const ATTR_RE = /\s+([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\S+))/g;

/** Pattern matching an HTML tag (opening, closing, or self-closing) */
const TAG_RE = /<\/?([a-zA-Z][a-zA-Z0-9]*)((?:\s+[^>]*?)?)(\s*\/?)>/g;

/**
 * Sanitize HTML input, keeping only allowlisted tags and attributes.
 * - Strips all tags not in the allowlist
 * - For `<a>` tags, only keeps the `href` attribute
 * - Strips all event handler attributes (onclick, onerror, etc.)
 * - Removes dangerous href values (javascript:, data:, vbscript:)
 *
 * @param input - Raw HTML string
 * @returns Sanitized HTML string
 */
export function sanitizeHtml(input: string): string {
  if (!input || typeof input !== 'string') return '';

  // Process each tag in the input
  const result = input.replace(TAG_RE, (match, tagName: string, attrs: string, selfClose: string) => {
    const tag = tagName.toLowerCase();

    // Strip tags not in allowlist
    if (!ALLOWED_TAGS.has(tag)) {
      return '';
    }

    // Check if this is a closing tag
    if (match.startsWith('</')) {
      return `</${tag}>`;
    }

    // For self-closing tags like <br /> or void elements
    if (tag === 'br') {
      return '<br>';
    }

    // Filter attributes — only keep allowed ones
    const allowedAttrSet = ALLOWED_ATTRS[tag];
    if (!allowedAttrSet || !attrs.trim()) {
      // No attributes allowed for this tag, or no attributes present
      return `<${tag}${selfClose}>`;
    }

    // First strip event handlers
    let cleanAttrs = attrs.replace(EVENT_HANDLER_RE, '');

    // Then extract only allowed attributes
    const keptAttrs: string[] = [];
    let attrMatch: RegExpExecArray | null;
    const attrRegex = new RegExp(ATTR_RE.source, 'g');

    while ((attrMatch = attrRegex.exec(cleanAttrs)) !== null) {
      const attrName = attrMatch[1].toLowerCase();
      const attrValue = attrMatch[2] ?? attrMatch[3] ?? attrMatch[4] ?? '';

      if (allowedAttrSet.has(attrName)) {
        // Validate href values — block javascript:, data:, vbscript: protocols
        if (attrName === 'href') {
          const hrefLower = attrValue.trim().toLowerCase();
          if (
            hrefLower.startsWith('javascript:') ||
            hrefLower.startsWith('data:') ||
            hrefLower.startsWith('vbscript:')
          ) {
            continue;
          }
        }
        keptAttrs.push(`${attrName}="${escapeAttrValue(attrValue)}"`);
      }
    }

    const attrStr = keptAttrs.length > 0 ? ' ' + keptAttrs.join(' ') : '';
    return `<${tag}${attrStr}${selfClose}>`;
  });

  return result;
}

/**
 * Escape special characters in attribute values to prevent injection.
 */
function escapeAttrValue(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
