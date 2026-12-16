import assert from 'node:assert/strict'

// Each background image is an independent document. Compact only its private
// IDs and class names, keeping the season selectors for the sampling tools.
export function packDrawing(svg: string) {
  const words = new Map<string, string>()
  const code = (key: string) => {
    if (!words.has(key))
      words.set(
        key,
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'[words.size] || 'z' + words.size,
      )
    return words.get(key)!
  }
  const ids = new Set([...svg.matchAll(/\bid="([\w-]+)"/g)].map((m) => m[1]))
  svg = svg.replace(/(id="|href="#|url\(#)([\w-]+)/g, (_, prefix, id) => {
    assert(ids.has(id), id)
    return prefix + code(id)
  })
  words.clear()
  const keep = new Set(['spring', 'summer', 'autumn', 'winter'])
  const cls = (key: string) => (keep.has(key) ? key : code(key))
  return svg
    .replace(/class="([^"]+)"/g, (_, keys) => 'class="' + keys.split(' ').map(cls).join(' ') + '"')
    .replace(/<style>[\s\S]*?<\/style>/g, (style) =>
      style.replace(/\.([a-zA-Z][\w-]*)/g, (_, key) => '.' + cls(key)),
    )
    .replace(/<linearGradient\b[^>]*>/g, (t) =>
      t.replace(' x1="0" y1="0"', '').replace(' x2="1"', '').replace(' y2="0"', ''),
    )
    .replace(/transform="[^"]+"/g, (t) => t.replaceAll(') ', ')').replaceAll('scale(0.', 'scale(.'))
    .replace(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"',
      '<svg viewBox="0 0 1600 1000"',
    )
}

// Only strip whitespace outside strings. In particular CSS variables hold
// entire quoted SVGs, and escaping changes inside those would alter the art.
export function packSheet(css: string) {
  return css
    .replace(
      /"[^"]*"|'[^']*'|\/\*[\s\S]*?\*\/|\s*([{};,>])\s*/g,
      (t, delimiter) => delimiter || (t.startsWith('/*') ? '' : t),
    )
    .replaceAll(';}', '}')
    .trim()
}
