import { describe, it, expect } from 'vitest'
import { sanitizeHtml } from '../../src/lib/sanitize'

describe('sanitizeHtml', () => {
  it('returns empty string for empty/null input', () => {
    expect(sanitizeHtml('')).toBe('')
    expect(sanitizeHtml(null as unknown as string)).toBe('')
    expect(sanitizeHtml(undefined as unknown as string)).toBe('')
  })

  it('preserves plain text without tags', () => {
    expect(sanitizeHtml('Hello world')).toBe('Hello world')
  })

  it('preserves allowed tags (p, b, i, strong, em, ul, ol, li, br)', () => {
    const input = '<p>Hello <b>bold</b> <i>italic</i> <strong>strong</strong> <em>em</em></p>'
    expect(sanitizeHtml(input)).toBe('<p>Hello <b>bold</b> <i>italic</i> <strong>strong</strong> <em>em</em></p>')
  })

  it('preserves list tags', () => {
    const input = '<ul><li>Item 1</li><li>Item 2</li></ul>'
    expect(sanitizeHtml(input)).toBe('<ul><li>Item 1</li><li>Item 2</li></ul>')
  })

  it('preserves ordered list tags', () => {
    const input = '<ol><li>First</li><li>Second</li></ol>'
    expect(sanitizeHtml(input)).toBe('<ol><li>First</li><li>Second</li></ol>')
  })

  it('preserves br tags', () => {
    expect(sanitizeHtml('Line 1<br>Line 2')).toBe('Line 1<br>Line 2')
    expect(sanitizeHtml('Line 1<br/>Line 2')).toBe('Line 1<br>Line 2')
    expect(sanitizeHtml('Line 1<br />Line 2')).toBe('Line 1<br>Line 2')
  })

  it('strips disallowed tags (script, div, span, img, iframe)', () => {
    expect(sanitizeHtml('<script>alert("xss")</script>')).toBe('alert("xss")')
    expect(sanitizeHtml('<div>content</div>')).toBe('content')
    expect(sanitizeHtml('<span>text</span>')).toBe('text')
    expect(sanitizeHtml('<img src="x.jpg">')).toBe('')
    expect(sanitizeHtml('<iframe src="evil.com"></iframe>')).toBe('')
  })

  it('preserves a tags with href attribute', () => {
    const input = '<a href="https://example.com">Link</a>'
    expect(sanitizeHtml(input)).toBe('<a href="https://example.com">Link</a>')
  })

  it('strips non-href attributes from a tags', () => {
    const input = '<a href="https://example.com" class="link" target="_blank" rel="noopener">Link</a>'
    expect(sanitizeHtml(input)).toBe('<a href="https://example.com">Link</a>')
  })

  it('strips all attributes from non-a allowed tags', () => {
    const input = '<p class="intro" id="main">Text</p>'
    expect(sanitizeHtml(input)).toBe('<p>Text</p>')
  })

  it('strips event handler attributes', () => {
    const input = '<a href="https://safe.com" onclick="alert(1)">Click</a>'
    expect(sanitizeHtml(input)).toBe('<a href="https://safe.com">Click</a>')
  })

  it('strips onerror from img (img itself is stripped too)', () => {
    const input = '<img src="x" onerror="alert(1)">'
    expect(sanitizeHtml(input)).toBe('')
  })

  it('blocks javascript: protocol in href', () => {
    const input = '<a href="javascript:alert(1)">XSS</a>'
    expect(sanitizeHtml(input)).toBe('<a>XSS</a>')
  })

  it('blocks data: protocol in href', () => {
    const input = '<a href="data:text/html,<script>alert(1)</script>">XSS</a>'
    expect(sanitizeHtml(input)).toBe('<a>XSS</a>')
  })

  it('blocks vbscript: protocol in href', () => {
    const input = '<a href="vbscript:msgbox">XSS</a>'
    expect(sanitizeHtml(input)).toBe('<a>XSS</a>')
  })

  it('blocks javascript: with mixed case', () => {
    const input = '<a href="JavaScript:alert(1)">XSS</a>'
    expect(sanitizeHtml(input)).toBe('<a>XSS</a>')
  })

  it('handles complex nested allowed tags', () => {
    const input = '<ul><li><b>Bold item</b></li><li><i>Italic item</i></li></ul>'
    expect(sanitizeHtml(input)).toBe('<ul><li><b>Bold item</b></li><li><i>Italic item</i></li></ul>')
  })

  it('handles mixed allowed and disallowed tags', () => {
    const input = '<div><p>Keep this</p><script>remove</script><b>and this</b></div>'
    expect(sanitizeHtml(input)).toBe('<p>Keep this</p>remove<b>and this</b>')
  })

  it('handles Vietnamese text content', () => {
    const input = '<p>Trái cây tươi <b>nhập khẩu</b> từ Đà Lạt</p>'
    expect(sanitizeHtml(input)).toBe('<p>Trái cây tươi <b>nhập khẩu</b> từ Đà Lạt</p>')
  })
})
