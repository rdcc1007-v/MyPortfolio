/**
 * Cloudflare Pages Function — receives the consultation form and forwards
 * the message without putting the inbox address in client source.
 *
 * Production env (Pages → Settings → Environment variables):
 *   CONTACT_EMAIL   required  (recipient)
 *   RESEND_API_KEY  optional  (preferred mailer)
 */

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

async function sendWithResend(env, { name, email, service, message }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'CC Portfolio <noreply@cclee-studio.com>',
      to: [env.CONTACT_EMAIL],
      reply_to: email,
      subject: `【My Portfolio 洽詢】${service || '一般'} · ${name}`,
      text: [
        `稱呼：${name}`,
        `來信：${email}`,
        `服務：${service || '（未選）'}`,
        '',
        '需求說明：',
        message,
      ].join('\n'),
    }),
  })
  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`resend ${res.status}: ${detail}`)
  }
}

async function sendWithFormSubmit(env, { name, email, service, message }) {
  const res = await fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(env.CONTACT_EMAIL)}`,
    {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Referer: 'https://cclee-portfolio.pages.dev/',
        Origin: 'https://cclee-portfolio.pages.dev',
      },
      body: JSON.stringify({
        name,
        email,
        service,
        message,
        _subject: `【My Portfolio 洽詢】${service || '一般'} · ${name}`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
      }),
    },
  )
  const body = await res.json().catch(() => ({}))
  if (!res.ok || body.success === 'false' || body.success === false) {
    throw new Error(body.message || `formsubmit ${res.status}`)
  }
}

export async function onRequestPost({ request, env }) {
  let payload
  try {
    payload = await request.json()
  } catch {
    return json({ error: 'invalid_json' }, 400)
  }

  if (payload?.gotcha) return json({ ok: true })

  const name = String(payload?.name || '').trim()
  const email = String(payload?.email || '').trim()
  const service = String(payload?.service || '').trim()
  const message = String(payload?.message || '').trim()

  if (!name || !isEmail(email) || !message) {
    return json({ error: 'invalid_fields' }, 400)
  }
  if (!env.CONTACT_EMAIL) {
    return json({ error: 'not_configured' }, 503)
  }

  try {
    const fields = { name, email, service, message }
    if (env.RESEND_API_KEY) await sendWithResend(env, fields)
    else await sendWithFormSubmit(env, fields)
    return json({ ok: true })
  } catch (error) {
    console.error('contact form failed', error)
    return json({ error: 'send_failed' }, 502)
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: 'POST, OPTIONS',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept',
    },
  })
}
