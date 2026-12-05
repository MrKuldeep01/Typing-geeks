import { generatePassage, HttpError } from './generatePassage.js'
import { clientIp, createRateLimiter } from './rateLimit.js'

// Serves POST /api/generate from the Vite dev/preview server so the API key never reaches the browser.

async function readJson(req) {
  let body = ''
  for await (const chunk of req) body += chunk
  try {
    return JSON.parse(body || '{}')
  } catch {
    throw new HttpError(400, 'Invalid JSON body')
  }
}

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(payload))
}

function isAllowed(limiter, req, res) {
  if (!limiter) return true
  const { success, reset } = limiter(clientIp(req))
  if (!success) res.setHeader('retry-after', String(Math.max(1, Math.ceil((reset - Date.now()) / 1000))))
  return success
}

export function createHandler(options, limiter = null) {
  return async (req, res) => {
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' })
    if (!isAllowed(limiter, req, res)) return sendJson(res, 429, { error: 'Too many requests' })
    try {
      const text = await generatePassage(await readJson(req), options)
      sendJson(res, 200, { text })
    } catch (error) {
      sendJson(res, error.status ?? 500, { error: error.message })
    }
  }
}

export function apiPlugin({ rateLimit, ...options }) {
  const handler = createHandler(options, createRateLimiter(rateLimit))
  // Must not return anything: Vite treats a returned function as a post-middleware hook.
  const mount = (server) => {
    server.middlewares.use('/api/generate', handler)
  }
  return { name: 'typeflow-api', configureServer: mount, configurePreviewServer: mount }
}
