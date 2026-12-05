<p align="center"><img src="assets/brand/logo-wordmark.webp" alt="TypeGeek - Practice, Improve, Type Smarter" width="600" /></p>

# TypeGeek — AI typing practice

**Live:** https://typegeek.netlify.app/

Pick a topic, the AI writes a passage, you type it against the clock and get speed and accuracy scores.

## Run

```bash
cp .env.example .env      # paste your free Gemini key (https://aistudio.google.com -> Get API key)
npm install
npm run dev               # http://localhost:5173
```

Without a key the app still works using the built-in passage library, and shows a notice.

| Script | What it does |
|---|---|
| `npm run dev` | Dev server + `/api/generate` endpoint |
| `npm test` | Unit tests for engine, scoring, cleanup, API validation |
| `npm run lint` | ESLint |
| `npm run build` / `npm run preview` | Production build / serve it locally (API included) |

## How it works

- The browser calls `POST /api/generate`. The Vite server plugin (`server/apiPlugin.js`) adds the key and calls Gemini, so the key is never sent to the browser.
- `/api/generate` is rate limited in memory per client IP (`server/rateLimit.js`): `RATE_LIMIT_PER_MINUTE` calls per minute, default 10. Counts reset when the server restarts.
- Or pick a category instead of a topic: 18 ready-made passages in 6 categories (`src/data/passages.js`), one per difficulty. Long tests continue into other categories before repeating; the same library is the AI fallback.
- AI text is normalised (`src/lib/textCleanup.js`) so every character can be typed, then trimmed to the word count.
- Each test is a pure state machine (`src/lib/typingEngine.js`): the timer starts on the first keystroke, pauses on blur, and ends at the time limit or at the last character.
- WPM = correct chars / 5 per minute. Accuracy counts every wrong keystroke, even ones fixed later.
- Settings, the current passage and the last 50 results are saved in `localStorage` (`typeflow:v1:*`).

## Structure

```
server/            generatePassage.js (prompt + Gemini call), apiPlugin.js (dev/preview middleware)
src/config.js      all options and defaults (shared with the server)
src/lib/           pure logic: typingEngine, scoring, textCleanup, passageService, storage, format
src/hooks/         useTypingTest, usePersistentState, useTheme
src/components/    screens (Setup, TestSession, TypingView, ResultsView) + ui/ primitives
tests/             node:test unit tests
```

## Shortcuts

`Tab` restart same text · `Esc` new topic
