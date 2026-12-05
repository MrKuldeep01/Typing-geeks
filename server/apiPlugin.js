import { generatePassage, HttpError } from './generatePassage.js'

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

function createHandler(options) {
  return async (req, res) => {
    if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' })
    try {
      const text = await generatePassage(await readJson(req), options)
      sendJson(res, 200, { text })
    } catch (error) {
      sendJson(res, error.status ?? 500, { error: error.message })
    }
  }
}

export function apiPlugin(options) {
  // Must not return anything: Vite treats a returned function as a post-middleware hook.
  const mount = (server) => {
    server.middlewares.use('/api/generate', createHandler(options))
  }
  return { name: 'typeflow-api', configureServer: mount, configurePreviewServer: mount }
}
