import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildPrompt, generatePassage } from '../server/generatePassage.js'
import { targetWordCount } from '../src/lib/passageService.js'
import { computeStats } from '../src/lib/scoring.js'
import { cleanText } from '../src/lib/textCleanup.js'
import { createTest, typingReducer } from '../src/lib/typingEngine.js'

const run = (state, actions) => actions.reduce(typingReducer, state)
const type = (value, at) => ({ type: 'input', value, at })

test('timer starts on first keystroke and words mode finishes at the last char', () => {
  const state = run(createTest('ab cd', null), [type('a', 1000), type('ab cd', 3000)])
  assert.equal(state.status, 'done')
  assert.equal(state.elapsedMs, 2000)
  assert.equal(state.keystrokes, 5)
})

test('time mode finishes at the limit and records one sample per second', () => {
  const state = run(createTest('hello world', 2000), [type('he', 0), { type: 'tick', at: 2500 }])
  assert.equal(state.status, 'done')
  assert.equal(state.elapsedMs, 2000)
  assert.deepEqual(state.samples, [2, 2])
})

test('corrected mistakes still lower accuracy', () => {
  const state = run(createTest('abcd', null), [type('ax', 0), type('a', 100), type('ab', 200)])
  const stats = computeStats(state)
  assert.equal(state.keystrokes, 3)
  assert.equal(state.correctKeystrokes, 2)
  assert.equal(stats.accuracy, 67)
  assert.equal(stats.errors, 0)
})

test('pause excludes away time from the clock', () => {
  const state = run(createTest('abcdef', null), [
    type('a', 0),
    { type: 'pause', at: 1000 },
    { type: 'tick', at: 50000 },
    type('ab', 60000),
    { type: 'tick', at: 61000 },
  ])
  assert.equal(state.elapsedMs, 2000)
})

test('input after done and beyond text length is ignored', () => {
  const done = run(createTest('ab', null), [type('ab', 0)])
  assert.equal(typingReducer(done, type('abc', 10)), done)
  assert.equal(run(createTest('ab', null), [type('abzz', 0)]).typed, 'ab')
})

test('wpm counts 5 chars as a word', () => {
  const stats = computeStats({ text: 'a'.repeat(50), typed: 'a'.repeat(50), keystrokes: 50, correctKeystrokes: 50, elapsedMs: 60000 })
  assert.equal(stats.wpm, 10)
  assert.equal(stats.raw, 10)
})

test('cleanText makes AI output typeable and trims to word count', () => {
  const raw = '**Title**\n“Smart” quotes — it’s fine…  extra   words here'
  assert.equal(cleanText(raw, 6), 'Title "Smart" quotes - it\'s fine...')
})

test('time mode asks for enough words, clamped to limits', () => {
  assert.equal(targetWordCount({ mode: 'time', duration: 60, words: 100 }), 150)
  assert.equal(targetWordCount({ mode: 'time', duration: 120, words: 100 }), 300)
  assert.equal(targetWordCount({ mode: 'words', duration: 60, words: 50 }), 50)
})

test('server rejects bad input before calling the AI', async () => {
  const options = { apiKey: 'test-key', model: 'm' }
  await assert.rejects(generatePassage({ topic: ' ', wordCount: 50, difficulty: 'normal' }, options), { status: 400 })
  await assert.rejects(generatePassage({ topic: 'x', wordCount: 5, difficulty: 'normal' }, options), { status: 400 })
  await assert.rejects(generatePassage({ topic: 'x', wordCount: 50, difficulty: 'hard' }, options), { status: 400 })
  await assert.rejects(generatePassage({ topic: 'x', wordCount: 50, difficulty: 'normal' }, { model: 'm' }), { status: 500 })
  assert.match(buildPrompt({ topic: 'Chess', wordCount: 80, hint: 'Simple.' }), /"Chess"[\s\S]*about 80 words/)
})
