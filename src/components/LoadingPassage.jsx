const LINE_WIDTHS = ['w-full', 'w-11/12', 'w-4/5']

export default function LoadingPassage({ topic }) {
  return (
    <div className="mx-auto w-full max-w-4xl" aria-busy="true">
      <p className="mb-6 text-sm text-subtle">
        Writing a passage about <span className="text-fg">{topic}</span>…
      </p>
      <div className="space-y-5">
        {LINE_WIDTHS.map((width) => (
          <div key={width} className={`h-6 animate-shimmer rounded-md bg-surface ${width}`} />
        ))}
      </div>
    </div>
  )
}
