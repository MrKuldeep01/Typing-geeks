import { formatDuration } from '../config.js'

export function describeTarget({ mode, duration, words }) {
  return mode === 'time' ? formatDuration(duration) : `${words} words`
}

export function formatClock(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  return `${minutes}:${String(totalSeconds % 60).padStart(2, '0')}`
}

export function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}
