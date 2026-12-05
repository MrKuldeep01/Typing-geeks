// Segmented control used for every single-choice setting.
export default function OptionGroup({ label, options, value, onChange }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-medium uppercase tracking-wider text-subtle">{label}</legend>
      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-bg p-1">
        {options.map((option) => {
          const selected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition
                focus-visible:outline-2 focus-visible:outline-accent
                ${selected ? 'bg-accent text-accent-fg shadow-sm' : 'text-subtle hover:text-fg'}`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
