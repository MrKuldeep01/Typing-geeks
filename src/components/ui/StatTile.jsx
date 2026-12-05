export default function StatTile({ label, value, unit, highlight = false }) {
  return (
    <div className="rounded-xl border border-border bg-surface px-4 py-3">
      <div className="text-xs font-medium uppercase tracking-wider text-subtle">{label}</div>
      <div className={`mt-1 font-mono text-2xl font-medium tabular-nums ${highlight ? 'text-accent' : ''}`}>
        {value}
        {unit && <span className="ml-1 text-sm text-subtle">{unit}</span>}
      </div>
    </div>
  )
}
