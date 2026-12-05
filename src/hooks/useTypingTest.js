import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { computeStats } from '../lib/scoring.js'
import { createTest, typingReducer } from '../lib/typingEngine.js'

const TICK_MS = 100

export function useTypingTest(text, limitMs) {
  const [test, dispatch] = useReducer(typingReducer, null, () => createTest(text, limitMs))

  useEffect(() => {
    if (test.status !== 'running') return undefined
    const id = setInterval(() => dispatch({ type: 'tick', at: performance.now() }), TICK_MS)
    return () => clearInterval(id)
  }, [test.status])

  const stats = useMemo(() => computeStats(test), [test])

  const input = useCallback((value) => dispatch({ type: 'input', value, at: performance.now() }), [])
  const pause = useCallback(() => dispatch({ type: 'pause', at: performance.now() }), [])
  const reset = useCallback(() => dispatch({ type: 'reset' }), [])

  return { test, stats, input, pause, reset }
}
