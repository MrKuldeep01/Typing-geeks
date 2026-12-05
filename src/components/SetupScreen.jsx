import { useState } from 'react'
import { DIFFICULTIES, DURATIONS, MODES, TOPIC_MAX_LENGTH, WORD_COUNTS } from '../config.js'
import { PASSAGE_CATEGORIES } from '../data/passages.js'
import { describeTarget } from '../lib/format.js'
import Button from './ui/Button.jsx'
import OptionGroup from './ui/OptionGroup.jsx'
import { SparkIcon } from './ui/icons.jsx'

function Question({ number, title, children }) {
  return (
    <section className="flex gap-3">
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[11px] font-semibold text-accent">
        {number}
      </span>
      <div className="min-w-0 flex-1 space-y-2.5">
        <h2 className="text-sm font-medium">{title}</h2>
        {children}
      </div>
    </section>
  )
}

export default function SetupScreen({ initialConfig, onGenerate, onCancel }) {
  const [config, setConfig] = useState(initialConfig)
  const update = (field) => (value) => setConfig((current) => ({ ...current, [field]: value }))
  const topic = config.topic.trim()
  const category = PASSAGE_CATEGORIES.find((item) => item.value === config.category)
  const isTimed = config.mode === 'time'
  const canSubmit = Boolean(topic || category)

  // Typing a topic and picking a category are two ways to answer question 1; one clears the other.
  const setTopic = (value) => setConfig((current) => ({ ...current, topic: value, category: null }))
  const toggleCategory = (value) =>
    setConfig((current) => ({ ...current, topic: '', category: current.category === value ? null : value }))

  const submit = (event) => {
    event.preventDefault()
    if (canSubmit) onGenerate({ ...config, topic })
  }

  return (
    <form
      onSubmit={submit}
      className="mx-auto w-full max-w-2xl animate-fade-in rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-7"
    >
      <h1 className="text-xl font-semibold tracking-tight">Let's set up your practice</h1>
      <p className="mt-1 text-sm text-subtle">Three quick choices and you're ready to type.</p>

      <div className="mt-6 space-y-6">
        <Question number={1} title="What would you like to type about?">
          <input
            autoFocus
            value={config.topic}
            maxLength={TOPIC_MAX_LENGTH}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Any topic for an AI passage, e.g. The history of chess"
            className="w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm outline-none transition placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-muted">Or pick a category:</span>
            {PASSAGE_CATEGORIES.map((item) => {
              const selected = item.value === config.category
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleCategory(item.value)}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    selected
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-border text-subtle hover:border-accent/60 hover:text-fg'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </Question>

        <Question number={2} title="How long?">
          <div className="flex flex-wrap items-start gap-2">
            <OptionGroup options={MODES.map(({ value, label }) => ({ value, label }))} value={config.mode} onChange={update('mode')} />
            {isTimed ? (
              <OptionGroup options={DURATIONS} value={config.duration} onChange={update('duration')} />
            ) : (
              <OptionGroup options={WORD_COUNTS} value={config.words} onChange={update('words')} />
            )}
          </div>
          <p className="text-xs text-subtle">{MODES.find((mode) => mode.value === config.mode)?.description}</p>
        </Question>

        <Question number={3} title="How challenging?">
          <OptionGroup options={DIFFICULTIES} value={config.difficulty} onChange={update('difficulty')} />
        </Question>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="min-w-0 truncate text-sm text-subtle">
          {canSubmit ? (
            <>
              <span className="text-fg">{category ? category.label : topic}</span> · {describeTarget(config)} ·{' '}
              {category ? 'ready-made passage' : 'AI-written'}
            </>
          ) : (
            'Type a topic or pick a category.'
          )}
        </p>
        <div className="flex items-center gap-2">
          {onCancel && (
            <Button variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit" variant="primary" disabled={!canSubmit} className="px-5">
            <SparkIcon />
            Start practice
          </Button>
        </div>
      </div>
    </form>
  )
}
