import { countCorrectChars } from './scoring.js'

// Pure state machine for one typing test. Timestamps come in with each action so it stays testable.
// status: idle -> running <-> paused -> done

export function createTest(text, limitMs) {
  return {
    text,
    limitMs, // null means no time limit (words mode)
    typed: '',
    status: 'idle',
    bankedMs: 0,
    resumedAt: null,
    elapsedMs: 0,
    keystrokes: 0,
    correctKeystrokes: 0,
    samples: [], // typed-correct char count at the end of each second
  }
}

function elapsedAt(state, at) {
  return state.bankedMs + (state.resumedAt === null ? 0 : at - state.resumedAt)
}

function finish(state, elapsedMs) {
  return { ...state, status: 'done', bankedMs: elapsedMs, resumedAt: null, elapsedMs }
}

function advanceClock(state, at) {
  const elapsedMs = state.limitMs === null ? elapsedAt(state, at) : Math.min(elapsedAt(state, at), state.limitMs)
  const samples = [...state.samples]
  const correct = countCorrectChars(state.text, state.typed)
  while (samples.length < Math.floor(elapsedMs / 1000)) samples.push(correct)

  const next = { ...state, elapsedMs, samples }
  return state.limitMs !== null && elapsedMs >= state.limitMs ? finish(next, elapsedMs) : next
}

function applyInput(state, value, at) {
  const typed = value.slice(0, state.text.length)
  let { keystrokes, correctKeystrokes } = state
  for (let i = state.typed.length; i < typed.length; i++) {
    keystrokes++
    if (typed[i] === state.text[i]) correctKeystrokes++
  }

  const resumedAt = state.status === 'running' ? state.resumedAt : at
  const next = advanceClock({ ...state, typed, keystrokes, correctKeystrokes, status: 'running', resumedAt }, at)
  return next.status !== 'done' && typed.length === state.text.length ? finish(next, next.elapsedMs) : next
}

export function typingReducer(state, action) {
  switch (action.type) {
    case 'input':
      return state.status === 'done' ? state : applyInput(state, action.value, action.at)
    case 'tick':
      return state.status === 'running' ? advanceClock(state, action.at) : state
    case 'pause':
      return state.status === 'running' ? { ...state, status: 'paused', bankedMs: elapsedAt(state, action.at), resumedAt: null } : state
    case 'reset':
      return createTest(state.text, state.limitMs)
    default:
      return state
  }
}
