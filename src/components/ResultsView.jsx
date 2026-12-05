import { formatClock } from '../lib/format.js'
import HistoryList from './HistoryList.jsx'
import WpmChart from './WpmChart.jsx'
import Button from './ui/Button.jsx'
import StatTile from './ui/StatTile.jsx'
import { EditIcon, RestartIcon, SparkIcon } from './ui/icons.jsx'

export default function ResultsView({ test, stats, isPersonalBest, history, onRetry, onNewText, onNewTopic }) {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-subtle">Your speed</div>
          <div className="font-mono text-6xl font-medium tabular-nums text-accent">
            {stats.wpm}
            <span className="ml-2 text-xl text-subtle">wpm</span>
          </div>
        </div>
        {isPersonalBest && (
          <span className="rounded-full bg-success/15 px-3 py-1 text-sm font-medium text-success">New personal best</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="Accuracy" value={stats.accuracy} unit="%" highlight />
        <StatTile label="Raw" value={stats.raw} unit="wpm" />
        <StatTile label="Errors" value={stats.errors} unit={`/ ${stats.correctChars + stats.errors} chars`} />
        <StatTile label="Time" value={formatClock(test.elapsedMs)} />
      </div>

      <WpmChart samples={test.samples} />

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={onRetry}>
          <RestartIcon /> Retry same text
        </Button>
        <Button onClick={onNewText}>
          <SparkIcon /> New text, same topic
        </Button>
        <Button variant="ghost" onClick={onNewTopic}>
          <EditIcon /> New topic
        </Button>
      </div>

      <HistoryList history={history} />
    </section>
  )
}
