// Single source of truth for app options. Shared by the client and the dev API server.

export const APP_NAME = 'TypeFlow'

export const MODES = [
  { value: 'time', label: 'Time' },
  { value: 'words', label: 'Words' },
]

export const DURATIONS = [30, 60, 120].map((seconds) => ({ value: seconds, label: `${seconds}s` }))

export const WORD_COUNTS = [50, 100, 200].map((count) => ({ value: count, label: `${count}` }))

export const DIFFICULTIES = [
  {
    value: 'simple',
    label: 'Simple',
    hint: 'Use short, common words and simple sentences. Avoid numbers and uncommon punctuation.',
  },
  {
    value: 'normal',
    label: 'Normal',
    hint: 'Use natural everyday vocabulary with normal punctuation.',
  },
  {
    value: 'advanced',
    label: 'Numbers & symbols',
    hint: 'Include some numbers and punctuation such as commas, colons, semicolons, parentheses and question marks.',
  },
]

export const TOPIC_SUGGESTIONS = ['Space exploration', 'Cricket', 'Indian history', 'Ocean life', 'Artificial intelligence', 'Healthy habits']

export const TOPIC_MAX_LENGTH = 80

export const WORD_LIMITS = { min: 20, max: 400 }

// Time mode generates enough text for a fast typist so the passage never runs out.
export const TIME_MODE_WORDS_PER_MINUTE = 150

export const HISTORY_LIMIT = 50

export const DEFAULT_SETTINGS = {
  topic: '',
  mode: 'time',
  duration: 60,
  words: 100,
  difficulty: 'normal',
  theme: 'dark',
}

export const STORAGE_KEYS = {
  settings: 'typeflow:v1:settings',
  passage: 'typeflow:v1:passage',
  history: 'typeflow:v1:history',
}
