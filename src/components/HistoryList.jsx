import { formatDate } from '../lib/format.js'

const VISIBLE_ROWS = 5

export default function HistoryList({ history }) {
  if (history.length === 0) return null

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-subtle">Recent tests</h2>
      <table className="w-full text-sm">
        <tbody>
          {history.slice(0, VISIBLE_ROWS).map((entry) => (
            <tr key={entry.date} className="border-t border-border first:border-t-0">
              <td className="w-full max-w-0 truncate py-2 pr-3">{entry.topic}</td>
              <td className="py-2 pr-3 whitespace-nowrap text-subtle">{entry.target}</td>
              <td className="py-2 pr-3 text-right font-mono whitespace-nowrap tabular-nums">{entry.wpm} wpm</td>
              <td className="py-2 pr-3 text-right font-mono tabular-nums text-subtle">{entry.accuracy}%</td>
              <td className="hidden py-2 text-right whitespace-nowrap text-subtle sm:table-cell">{formatDate(entry.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
