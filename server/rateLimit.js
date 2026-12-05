// In-memory limit on /api/generate so one client can't use up the Gemini quota.
// Per client IP, sliding window. Resets when the server restarts.
export function createRateLimiter({ limit = 10, windowMs = 60_000 } = {}) {
  const hits = new Map() // ip -> timestamps of allowed calls inside the window

  // Drop idle clients so the map doesn't grow forever. unref: never keeps the process alive.
  setInterval(() => {
    const cutoff = Date.now() - windowMs
    for (const [ip, times] of hits) if (times[times.length - 1] <= cutoff) hits.delete(ip)
  }, windowMs).unref()

  return (identifier) => {
    const now = Date.now()
    const times = (hits.get(identifier) ?? []).filter((time) => time > now - windowMs)
    const success = times.length < limit
    if (success) times.push(now)
    hits.set(identifier, times)
    return { success, reset: times[0] + windowMs }
  }
}

// First x-forwarded-for entry is the client when behind a proxy/host; else the socket address.
export function clientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  const first = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0].trim()
  return first || req.socket?.remoteAddress || 'unknown'
}
