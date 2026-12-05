import { useEffect, useRef, useState } from 'react'
import { formatClock } from '../lib/format.js'
import TextDisplay from './TextDisplay.jsx'

function LiveStat({ label, value }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="font-mono text-2xl font-medium tabular-nums text-accent">{value}</span>
      <span className="text-xs uppercase tracking-wider text-subtle">{label}</span>
    </div>
  )
}

export default function TypingView({ test, stats, onInput, onPause }) {
  const inputRef = useRef(null)
  const [focused, setFocused] = useState(true)
  const started = test.status !== 'idle'
  const timeMode = test.limitMs !== null

  const clock = timeMode ? formatClock(test.limitMs - test.elapsedMs) : formatClock(test.elapsedMs)
  const progress = timeMode ? test.elapsedMs / test.limitMs : test.typed.length / test.text.length

  // Any printable key brings focus back to the hidden input.
  useEffect(() => {
    const refocus = (event) => {
      if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) inputRef.current?.focus()
    }
    window.addEventListener('keydown', refocus)
    return () => window.removeEventListener('keydown', refocus)
  }, [])

  const handleBlur = () => {
    setFocused(false)
    onPause()
  }

  return (
    <section className="mx-auto w-full max-w-4xl">
      <div className={`mb-6 flex items-center justify-between transition-opacity ${started ? 'opacity-100' : 'opacity-40'}`}>
        <div className="flex gap-6">
          <LiveStat label="wpm" value={stats.wpm} />
          <LiveStat label="acc" value={`${stats.accuracy}%`} />
        </div>
        <span className="font-mono text-2xl font-medium tabular-nums">{clock}</span>
      </div>

      <div className="mb-8 h-0.5 overflow-hidden rounded-full bg-border">
        <div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${Math.min(progress, 1) * 100}%` }} />
      </div>

      <div className="relative cursor-text" onClick={() => inputRef.current?.focus()}>
        <input
          ref={inputRef}
          autoFocus
          value={test.typed}
          onChange={(event) => onInput(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          onPaste={(event) => event.preventDefault()}
          onDrop={(event) => event.preventDefault()}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Type the passage"
          className="absolute inset-0 opacity-0"
        />
        <div className={`transition ${focused ? '' : 'blur-sm opacity-60'}`}>
          <TextDisplay text={test.text} typed={test.typed} caretBlinking={test.status !== 'running'} />
        </div>
        {!focused && (
          <div className="absolute inset-0 grid place-items-center text-sm font-medium text-fg">
            {test.status === 'paused' ? 'Paused - click or press any key to continue' : 'Click or press any key to focus'}
          </div>
        )}
      </div>

      <p className={`mt-8 text-center text-sm text-subtle transition-opacity ${started ? 'opacity-0' : 'opacity-100'}`}>
        The timer starts with your first keystroke.
      </p>
    </section>
  )
}
