import { TIME_MODE_WORDS_PER_MINUTE, WORD_LIMITS } from '../config.js'
import { PASSAGE_CATEGORIES } from '../data/passages.js'
import { cleanText } from './textCleanup.js'

export function targetWordCount({ mode, duration, words }) {
  const count = mode === 'time' ? Math.ceil((duration / 60) * TIME_MODE_WORDS_PER_MINUTE) : words
  return Math.min(Math.max(count, WORD_LIMITS.min), WORD_LIMITS.max)
}

async function requestAiPassage(body) {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw Object.assign(new Error(data.error || `Request failed (${response.status})`), { status: response.status })
  return data.text
}

export const findCategory = (value) => PASSAGE_CATEGORIES.find((category) => category.value === value)

// Matching difficulty first, then the rest; skip ahead if that one was just typed.
function orderCategory(category, difficulty, previousText) {
  const list = [...category.passages].sort((a, b) => (b.difficulty === difficulty) - (a.difficulty === difficulty))
  const justTyped = previousText && previousText.startsWith(list[0].text.slice(0, 60))
  return justTyped ? [...list.slice(1), list[0]] : list
}

// Chosen category first, then the other categories, so long tests don't repeat a passage
// until the whole library has been used.
export function buildLibraryText({ category, difficulty, wordCount, previousText }) {
  const first = findCategory(category) ?? PASSAGE_CATEGORIES[Math.floor(Math.random() * PASSAGE_CATEGORIES.length)]
  const others = PASSAGE_CATEGORIES.filter((item) => item !== first).map((item) => orderCategory(item, difficulty))
  const queue = [...orderCategory(first, difficulty, previousText), ...others.flat()]
  const parts = []
  let words = 0
  for (let i = 0; words < wordCount; i++) {
    const { text } = queue[i % queue.length]
    parts.push(text)
    words += text.split(' ').length
  }
  return parts.join(' ')
}

// Always resolves. A picked category uses the library directly; an AI topic falls back
// to the library when the AI call fails.
export async function getPassage({ topic, category, mode, duration, words, difficulty }, previousText) {
  const wordCount = targetWordCount({ mode, duration, words })
  const fromLibrary = () => cleanText(buildLibraryText({ category, difficulty, wordCount, previousText }), wordCount)
  if (findCategory(category)) return { text: fromLibrary(), createdAt: Date.now(), source: 'library' }
  try {
    const text = await requestAiPassage({ topic, wordCount, difficulty })
    return { text: cleanText(text, wordCount), createdAt: Date.now(), source: 'ai' }
  } catch (error) {
    return { text: fromLibrary(), createdAt: Date.now(), source: 'fallback', error: error.message, rateLimited: error.status === 429 }
  }
}
