import { useLayoutEffect, useMemo, useRef } from 'react'

// Each word keeps its trailing space so lines only wrap between words.
function splitWords(text) {
  let start = 0
  return text.split(/(?<= )/).map((part) => {
    const word = { part, start }
    start += part.length
    return word
  })
}

function charClass(expected, actual) {
  if (actual === undefined) return 'text-muted'
  if (actual === expected) return 'text-fg'
  return expected === ' ' ? 'rounded-sm bg-error/30' : 'text-error'
}

export default function TextDisplay({ text, typed, caretBlinking }) {
  const contentRef = useRef(null)
  const caretRef = useRef(null)
  const words = useMemo(() => splitWords(text), [text])

  // Moves the caret and scrolls so the current line stays second from the top.
  useLayoutEffect(() => {
    const position = () => {
      const content = contentRef.current
      const atEnd = typed.length >= text.length
      const char = content.querySelector(`[data-i="${Math.min(typed.length, text.length - 1)}"]`)
      if (!char) return

      const lineHeight = parseFloat(getComputedStyle(content).lineHeight)
      const line = Math.floor(char.offsetTop / lineHeight)
      const left = char.offsetLeft + (atEnd ? char.offsetWidth : 0)

      content.style.transform = `translateY(${-Math.max(0, line - 1) * lineHeight}px)`
      caretRef.current.style.transform = `translate(${left}px, ${char.offsetTop}px)`
      caretRef.current.style.height = `${char.offsetHeight}px`
    }

    position()
    window.addEventListener('resize', position)
    return () => window.removeEventListener('resize', position)
  }, [text, typed])

  return (
    // Viewport height = 3 line heights; keep in sync with the leading classes below.
    <div className="h-[6.75rem] overflow-hidden sm:h-[8.25rem]">
      <div
        ref={contentRef}
        className="relative font-mono text-xl leading-[2.25rem] transition-transform duration-200 ease-out select-none sm:text-[1.6rem] sm:leading-[2.75rem]"
      >
        <span
          ref={caretRef}
          className={`absolute top-0 left-0 w-0.5 rounded-full bg-accent transition-transform duration-100 ease-out ${caretBlinking ? 'animate-blink' : ''}`}
        />
        {words.map(({ part, start }) => (
          <span key={start} className="inline-block whitespace-pre">
            {[...part].map((char, offset) => {
              const i = start + offset
              return (
                <span key={i} data-i={i} className={charClass(char, typed[i])}>
                  {char}
                </span>
              )
            })}
          </span>
        ))}
      </div>
    </div>
  )
}
