import { DIFFICULTIES, TOPIC_MAX_LENGTH, WORD_LIMITS } from '../src/config.js'

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models'

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function validate({ topic, wordCount, difficulty }) {
  const cleanTopic = String(topic ?? '').trim().slice(0, TOPIC_MAX_LENGTH)
  const level = DIFFICULTIES.find((item) => item.value === difficulty)
  const count = Number(wordCount)

  if (!cleanTopic) throw new HttpError(400, 'Topic is required')
  if (!level) throw new HttpError(400, 'Unknown difficulty')
  if (!Number.isInteger(count) || count < WORD_LIMITS.min || count > WORD_LIMITS.max) {
    throw new HttpError(400, `Word count must be between ${WORD_LIMITS.min} and ${WORD_LIMITS.max}`)
  }
  return { topic: cleanTopic, wordCount: count, hint: level.hint }
}

export function buildPrompt({ topic, wordCount, hint }) {
  return [
    `Write an informative passage about "${topic}" for a typing practice test.`,
    `Length: about ${wordCount} words.`,
    hint,
    'Output plain prose only: no title, headings, lists, markdown, emojis or quotation marks.',
    'Use only standard ASCII characters.',
  ].join('\n')
}

export async function generatePassage(params, { apiKey, model }) {
  if (!apiKey) throw new HttpError(500, 'GEMINI_API_KEY is not set in .env')

  const response = await fetch(`${GEMINI_URL}/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify({
      contents: [{ parts: [{ text: buildPrompt(validate(params)) }] }],
      generationConfig: { temperature: 0.9 },
    }),
  })

  if (!response.ok) {
    const status = response.status === 429 ? 429 : 502
    throw new HttpError(status, `AI request failed (${response.status})`)
  }

  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('').trim()
  if (!text) throw new HttpError(502, 'AI returned an empty response')
  return text
}
