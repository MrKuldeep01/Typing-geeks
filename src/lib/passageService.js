import { TIME_MODE_WORDS_PER_MINUTE, WORD_LIMITS } from '../config.js'
import { FALLBACK_PASSAGES } from '../data/fallbackPassages.js'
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

function buildFallbackText(wordCount) {
  const start = Math.floor(Math.random() * FALLBACK_PASSAGES.length)
  const parts = []
  let words = 0
  for (let i = 0; words < wordCount; i++) {
    const passage = FALLBACK_PASSAGES[(start + i) % FALLBACK_PASSAGES.length]
    parts.push(passage)
    words += passage.split(' ').length
  }
  return parts.join(' ')
}

// Always resolves: falls back to built-in text when the AI call fails.
export async function getPassage({ topic, mode, duration, words, difficulty }) {
  const wordCount = targetWordCount({ mode, duration, words })
  try {
    const text = await requestAiPassage({ topic, wordCount, difficulty })
    return { text: cleanText(text, wordCount), createdAt: Date.now(), source: 'ai' }
  } catch (error) {
    return { text: cleanText(buildFallbackText(wordCount), wordCount), createdAt: Date.now(), source: 'fallback', error: error.message, rateLimited: error.status === 429 }
  }
}
