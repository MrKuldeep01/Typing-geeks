import { useEffect, useState } from 'react'
import { loadValue, saveValue } from '../lib/storage.js'

export function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => loadValue(key, initialValue))

  useEffect(() => {
    saveValue(key, value)
  }, [key, value])

  return [value, setValue]
}
