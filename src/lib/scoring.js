// Standard typing-test formulas: a "word" is 5 characters.

const CHARS_PER_WORD = 5

export function countCorrectChars(text, typed) {
  let correct = 0
  for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) correct++
  return correct
}

export function wordsPerMinute(chars, elapsedMs) {
  return elapsedMs > 0 ? Math.round((chars / CHARS_PER_WORD) * (60000 / elapsedMs)) : 0
}

export function computeStats({ text, typed, keystrokes, correctKeystrokes, elapsedMs }) {
  const correctChars = countCorrectChars(text, typed)
  return {
    wpm: wordsPerMinute(correctChars, elapsedMs),
    raw: wordsPerMinute(typed.length, elapsedMs),
    // Counts every wrong keystroke, even ones later fixed with backspace.
    accuracy: keystrokes > 0 ? Math.round((correctKeystrokes / keystrokes) * 100) : 100,
    correctChars,
    errors: typed.length - correctChars,
  }
}
