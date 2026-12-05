// localStorage can be unavailable (private mode, blocked site data), so every access is guarded.

export function loadValue(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveValue(key, value) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Persistence is best effort; the app keeps working in memory.
  }
}
