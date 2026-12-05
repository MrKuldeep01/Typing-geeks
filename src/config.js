// Single source of truth for app options. Shared by the client and the dev API server.

export const APP_NAME = 'TypeGeek'

export const MODES = [
  { value: 'time', label: 'Against the clock', description: 'Type as much as you can before the timer runs out.' },
  { value: 'words', label: 'Fixed length', description: 'Finish a passage of a set length at your own pace.' },
]

export const formatDuration = (seconds) => (seconds < 60 ? `${seconds} sec` : `${seconds / 60} min`)

export const DURATIONS = [30, 60, 120, 300, 600].map((seconds) => ({ value: seconds, label: formatDuration(seconds) }))

export const WORD_COUNTS = [25, 50, 100, 200, 500].map((count) => ({ value: count, label: `${count} words` }))

export const DIFFICULTIES = [
  {
    value: 'simple',
    label: 'Easy',
    description: 'Short, common words. Good for warming up.',
    hint: 'Use short, common words and simple sentences. Avoid numbers and uncommon punctuation.',
  },
  {
    value: 'normal',
    label: 'Standard',
    description: 'Everyday writing with normal punctuation.',
    hint: 'Use natural everyday vocabulary with normal punctuation.',
  },
  {
    value: 'advanced',
    label: 'Challenging',
    description: 'Includes numbers and punctuation like ; : ( ) ?',
    hint: 'Include some numbers and punctuation such as commas, colons, semicolons, parentheses and question marks.',
  },
]

export const TOPIC_SUGGESTIONS = ['Space exploration', 'Cricket', 'Indian history', 'Ocean life', 'Healthy habits']

export const TOPIC_MAX_LENGTH = 80

// max covers a 10 min test at TIME_MODE_WORDS_PER_MINUTE.
export const WORD_LIMITS = { min: 20, max: 1500 }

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
