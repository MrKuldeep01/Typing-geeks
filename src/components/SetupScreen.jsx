import { useState } from 'react'
import { DIFFICULTIES, DURATIONS, MODES, TOPIC_MAX_LENGTH, TOPIC_SUGGESTIONS, WORD_COUNTS } from '../config.js'
import { describeTarget } from '../lib/format.js'
import Button from './ui/Button.jsx'
import OptionGroup from './ui/OptionGroup.jsx'
import { SparkIcon } from './ui/icons.jsx'

function Question({ number, title, children }) {
  return (
    <section className="flex gap-4">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent">
        {number}
      </span>
      <div className="min-w-0 flex-1 space-y-3">
        <h2 className="text-base font-medium">{title}</h2>
        {children}
      </div>
    </section>
  )
}

export default function SetupScreen({ initialConfig, onGenerate, onCancel }) {
  const [config, setConfig] = useState(initialConfig)
  const update = (field) => (value) => setConfig((current) => ({ ...current, [field]: value }))
  const topic = config.topic.trim()
  const isTimed = config.mode === 'time'

  const submit = (event) => {
    event.preventDefault()
    if (topic) onGenerate({ ...config, topic })
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight">Let's set up your practice</h1>
      <p className="mt-1 text-sm text-subtle">Answer a few quick questions and we'll write a passage just for you.</p>

      <div className="mt-8 space-y-8">
        <Question number={1} title="What would you like to type about?">
          <input
            autoFocus
            value={config.topic}
            maxLength={TOPIC_MAX_LENGTH}
            onChange={(event) => update('topic')(event.target.value)}
            placeholder="Type any topic, e.g. The history of chess"
            className="w-full rounded-xl border border-border bg-bg px-4 py-3 text-base outline-none transition placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted">Or pick one:</span>
            {TOPIC_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                aria-pressed={suggestion === config.topic}
                onClick={() => update('topic')(suggestion)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  suggestion === config.topic
                    ? 'border-accent bg-accent/10 text-fg'
                    : 'border-border text-subtle hover:border-accent/60 hover:text-fg'
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </Question>

        <Question number={2} title="How would you like to practise?">
          <OptionGroup options={MODES} value={config.mode} onChange={update('mode')} />
        </Question>

        <Question number={3} title={isTimed ? 'How long should the test run?' : 'How long should the passage be?'}>
          {isTimed ? (
            <OptionGroup options={DURATIONS} value={config.duration} onChange={update('duration')} />
          ) : (
            <OptionGroup options={WORD_COUNTS} value={config.words} onChange={update('words')} />
          )}
        </Question>

        <Question number={4} title="How challenging should it be?">
          <OptionGroup options={DIFFICULTIES} value={config.difficulty} onChange={update('difficulty')} />
        </Question>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
        <p className="text-sm text-subtle">
          {topic ? (
            <>
              <span className="text-fg">{topic}</span> · {describeTarget(config)}
            </>
          ) : (
            'Choose a topic to continue.'
          )}
        </p>
        <div className="flex items-center gap-2">
          {onCancel && (
            <Button variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button type="submit" variant="primary" disabled={!topic} className="px-5">
            <SparkIcon />
            Start practice
          </Button>
        </div>
      </div>
    </form>
  )
}
