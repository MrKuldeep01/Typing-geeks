import { useCallback, useEffect, useState } from 'react'
import { DIFFICULTIES } from '../config.js'
import { useTypingTest } from '../hooks/useTypingTest.js'
import { describeTarget } from '../lib/format.js'
import ResultsView from './ResultsView.jsx'
import TypingView from './TypingView.jsx'
import Kbd from './ui/Kbd.jsx'

const bestWpm = (history) => history.reduce((best, entry) => Math.max(best, entry.wpm), 0)

// Owns one passage: runs the test, reports the result and handles retry shortcuts.
export default function TestSession({ passage, history, onComplete, onNewText, onNewTopic }) {
  const limitMs = passage.mode === 'time' ? passage.duration * 1000 : null
  const { test, stats, input, pause, reset } = useTypingTest(passage.text, limitMs)
  const [previousBest, setPreviousBest] = useState(() => bestWpm(history))
  const done = test.status === 'done'
  const difficulty = DIFFICULTIES.find((item) => item.value === passage.difficulty)?.label

  const retry = useCallback(() => {
    setPreviousBest(bestWpm(history))
    reset()
  }, [history, reset])

  useEffect(() => {
    if (!done) return
    onComplete({
      date: Date.now(),
      topic: passage.topic,
      target: describeTarget(passage),
      wpm: stats.wpm,
      raw: stats.raw,
      accuracy: stats.accuracy,
      errors: stats.errors,
      elapsedMs: test.elapsedMs,
    })
  }, [done, onComplete, passage, stats, test.elapsedMs])

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key === 'Tab') {
        event.preventDefault()
        retry()
      } else if (event.key === 'Escape') {
        onNewTopic()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [retry, onNewTopic])

  return (
    <div className="animate-fade-in space-y-10">
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-2 text-xs text-subtle">
        <span className="rounded-full bg-accent/15 px-3 py-1 font-medium text-accent">{passage.topic}</span>
        <span className="rounded-full border border-border px-3 py-1">{describeTarget(passage)}</span>
        <span className="rounded-full border border-border px-3 py-1">{difficulty}</span>
      </div>

      {done ? (
        <ResultsView
          test={test}
          stats={stats}
          isPersonalBest={previousBest > 0 && stats.wpm > previousBest}
          history={history}
          onRetry={retry}
          onNewText={onNewText}
          onNewTopic={onNewTopic}
        />
      ) : (
        <TypingView test={test} stats={stats} onInput={input} onPause={pause} />
      )}

      <p className="flex items-center justify-center gap-4 text-xs text-subtle">
        <span>
          <Kbd>Tab</Kbd> restart
        </span>
        <span>
          <Kbd>Esc</Kbd> new topic
        </span>
      </p>
    </div>
  )
}
