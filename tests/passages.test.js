import assert from 'node:assert/strict'
import test from 'node:test'
import { PASSAGE_CATEGORIES } from '../src/data/passages.js'
import { buildLibraryText, getPassage } from '../src/lib/passageService.js'

const science = PASSAGE_CATEGORIES.find((item) => item.value === 'science').passages
const textFor = (difficulty) => science.find((item) => item.difficulty === difficulty).text

test('library has 6 categories with one typeable passage per difficulty', () => {
  assert.equal(PASSAGE_CATEGORIES.length, 6)
  for (const category of PASSAGE_CATEGORIES) {
    assert.deepEqual(category.passages.map((item) => item.difficulty).sort(), ['advanced', 'normal', 'simple'])
    for (const { text } of category.passages) assert.doesNotMatch(text, /[^\x20-\x7E]/)
  }
})

test('category passage starts with the chosen difficulty, new text moves on', () => {
  const first = buildLibraryText({ category: 'science', difficulty: 'advanced', wordCount: 50 })
  assert.ok(first.startsWith(textFor('advanced')))
  const next = buildLibraryText({ category: 'science', difficulty: 'advanced', wordCount: 50, previousText: first })
  assert.ok(!next.startsWith(textFor('advanced')))
})

test('long tests use the whole library before repeating a passage', () => {
  const all = PASSAGE_CATEGORIES.flatMap((item) => item.passages)
  const totalWords = all.reduce((sum, { text }) => sum + text.split(' ').length, 0)
  const text = buildLibraryText({ category: 'health', difficulty: 'normal', wordCount: totalWords })
  for (const { text: passage } of all) assert.equal(text.split(passage).length - 1, 1)
})

test('picked category never calls the AI; AI failure falls back to the library', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 404, json: async () => ({}) }))
  const config = { topic: '', mode: 'words', duration: 60, words: 50, difficulty: 'normal' }

  const library = await getPassage({ ...config, category: 'science' })
  assert.equal(library.source, 'library')
  assert.equal(fetchMock.mock.callCount(), 0)
  assert.equal(library.text.split(' ').length, 50)

  const fallback = await getPassage({ ...config, topic: 'Chess', category: null })
  assert.equal(fallback.source, 'fallback')
  assert.equal(fetchMock.mock.callCount(), 1)
  assert.equal(fallback.text.split(' ').length, 50)
})
