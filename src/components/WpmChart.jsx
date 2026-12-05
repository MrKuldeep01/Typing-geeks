import { wordsPerMinute } from '../lib/scoring.js'

const WIDTH = 600
const HEIGHT = 160
const PAD = { top: 12, right: 12, bottom: 24, left: 36 }

// samples[i] = correct characters typed by the end of second i + 1.
export default function WpmChart({ samples }) {
  if (samples.length < 2) return null

  const points = samples.map((chars, i) => wordsPerMinute(chars, (i + 1) * 1000))
  const maxY = Math.max(10, Math.ceil((Math.max(...points) * 1.15) / 10) * 10)
  const plotWidth = WIDTH - PAD.left - PAD.right
  const plotHeight = HEIGHT - PAD.top - PAD.bottom
  const x = (i) => PAD.left + (i / (points.length - 1)) * plotWidth
  const y = (value) => PAD.top + plotHeight - (value / maxY) * plotHeight
  const line = points.map((value, i) => `${x(i)},${y(value)}`).join(' ')
  const gridValues = [0, maxY / 2, maxY]

  return (
    <figure className="rounded-xl border border-border bg-surface p-4">
      <figcaption className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">WPM over time</figcaption>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label="Words per minute over the test">
        {gridValues.map((value) => (
          <g key={value}>
            <line x1={PAD.left} x2={WIDTH - PAD.right} y1={y(value)} y2={y(value)} className="stroke-border" strokeDasharray="3 4" />
            <text x={PAD.left - 8} y={y(value) + 4} textAnchor="end" className="fill-subtle font-mono text-[11px]">
              {Math.round(value)}
            </text>
          </g>
        ))}
        <text x={PAD.left} y={HEIGHT - 4} className="fill-subtle font-mono text-[11px]">1s</text>
        <text x={WIDTH - PAD.right} y={HEIGHT - 4} textAnchor="end" className="fill-subtle font-mono text-[11px]">
          {points.length}s
        </text>
        <polyline points={line} fill="none" className="stroke-accent" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    </figure>
  )
}
