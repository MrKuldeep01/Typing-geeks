// Normalises text so every character in a passage can be typed on a standard keyboard.

const REPLACEMENTS = [
  [/[‘’‚‛′]/g, "'"],
  [/[“”„‟″]/g, '"'],
  [/[‐-―−]/g, '-'],
  [/…/g, '...'],
  [/[*_#`>~|]/g, ''],
  [/[^\x20-\x7E\s]/g, ''],
  [/\s+/g, ' '],
]

export function cleanText(raw, maxWords) {
  const text = REPLACEMENTS.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), raw).trim()
  return text.split(' ').slice(0, maxWords).join(' ')
}
