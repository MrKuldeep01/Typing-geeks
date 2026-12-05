import { useState } from 'react'
import { DIFFICULTIES, DURATIONS, MODES, TOPIC_MAX_LENGTH, TOPIC_SUGGESTIONS, WORD_COUNTS } from '../config.js'
import Button from './ui/Button.jsx'
import OptionGroup from './ui/OptionGroup.jsx'
import { SparkIcon } from './ui/icons.jsx'

export default function SetupScreen({ initialConfig, onGenerate, onCancel }) {
  const [config, setConfig] = useState(initialConfig)
  const update = (field) => (value) => setConfig((current) => ({ ...current, [field]: value }))
  const canSubmit = Boolean(config.topic.trim())

  const submit = (event) => {
    event.preventDefault()
    if (canSubmit) onGenerate({ ...config, topic: config.topic.trim() })
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight">What would you like to type about?</h1>
      <p className="mt-1 text-sm text-subtle">AI writes a fresh passage on your topic. Then type it and see your speed and accuracy.</p>

      <input
        autoFocus
        value={config.topic}
        maxLength={TOPIC_MAX_LENGTH}
        onChange={(event) => update('topic')(event.target.value)}
        placeholder="e.g. The history of chess"
        className="mt-6 w-full rounded-xl border border-border bg-bg px-4 py-3 text-base outline-none transition placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {TOPIC_SUGGESTIONS.map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => update('topic')(topic)}
            className="rounded-full border border-border px-3 py-1 text-xs text-subtle transition hover:border-accent/60 hover:text-fg"
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <OptionGroup label="Mode" options={MODES} value={config.mode} onChange={update('mode')} />
        {config.mode === 'time' ? (
          <OptionGroup label="Duration" options={DURATIONS} value={config.duration} onChange={update('duration')} />
        ) : (
          <OptionGroup label="Words" options={WORD_COUNTS} value={config.words} onChange={update('words')} />
        )}
        <div className="sm:col-span-2">
          <OptionGroup label="Difficulty" options={DIFFICULTIES} value={config.difficulty} onChange={update('difficulty')} />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-end gap-2">
        {onCancel && (
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" disabled={!canSubmit} className="px-5">
          <SparkIcon />
          Generate passage
        </Button>
      </div>
    </form>
  )
}
