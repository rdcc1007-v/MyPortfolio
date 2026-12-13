import { existsSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function loadHiddenEnv() {
  const env = { ...process.env }
  for (const file of ['.dev.vars', '.env.local']) {
    if (!existsSync(file)) continue
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eq = trimmed.indexOf('=')
      if (eq < 1) continue
      const key = trimmed.slice(0, eq).trim()
      const value = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '')
      if (key) env[key] = value
    }
  }
  return env
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function formatPurposes(purposes) {
  if (Array.isArray(purposes)) return purposes.filter(Boolean).join('、') || '（未填）'
  const s = String(purposes || '').trim()
  return s || '（未填）'
}

async function forwardContact(payload, env) {
  if (payload?.gotcha) return { status: 200, json: { ok: true } }

  const name = String(payload?.name || '').trim()
  const contact = String(payload?.contact || payload?.email || '').trim()
  const service = String(payload?.service || '').trim()
  const message = String(payload?.message || '').trim()
  const materialProgress = String(payload?.materialProgress || '').trim()
  const timeline = String(payload?.timeline || '').trim()
  const notes = String(payload?.notes || '').trim()
  const purposes = payload?.purposes

  if (!name || !contact || !service || !message) {
    return { status: 400, json: { error: 'invalid_fields' } }
  }
  if (!env.CONTACT_EMAIL) {
    return { status: 503, json: { error: 'not_configured' } }
  }

  const res = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(env.CONTACT_EMAIL)}`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email: isEmail(contact) ? contact : env.CONTACT_EMAIL,
        contact,
        service,
        purposes: formatPurposes(purposes),
        materialProgress,
        timeline,
        notes,
        message,
        _subject: `【My Portfolio 需求評估】${service || '一般'} · ${name}`,
        _replyto: isEmail(contact) ? contact : undefined,
        _template: 'table',
        _captcha: 'false',
      }),
    },
  )
  const body = await res.json().catch(() => ({}))
  if (!res.ok || body.success === 'false' || body.success === false) {
    return { status: 502, json: { error: 'send_failed' } }
  }
  return { status: 200, json: { ok: true } }
}

function localContactApi() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 204
          res.end()
          return
        }
        if (req.method !== 'POST') return next()

        const chunks = []
        req.on('data', (chunk) => chunks.push(chunk))
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json')
          try {
            const payload = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
            const result = await forwardContact(payload, loadHiddenEnv())
            res.statusCode = result.status
            res.end(JSON.stringify(result.json))
          } catch {
            res.statusCode = 500
            res.end(JSON.stringify({ error: 'send_failed' }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), localContactApi()],
})
