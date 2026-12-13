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

function formatPurposes(purposes) {
  if (Array.isArray(purposes)) return purposes.filter(Boolean).join('、') || '（未填）'
  const s = String(purposes || '').trim()
  return s || '（未填）'
}

function buildInquiryText(fields) {
  return [
    `稱呼／品牌：${fields.name}`,
    `聯絡方式：${fields.contact}`,
    `想諮詢的方案：${fields.service || '（未選）'}`,
    `網站主要目的：${formatPurposes(fields.purposes)}`,
    `素材準備進度：${fields.materialProgress || '（未填）'}`,
    `預計上線時間：${fields.timeline || '（未填）'}`,
    '',
    '需求說明：',
    fields.message,
    '',
    '補充說明：',
    fields.notes || '（無）',
  ].join('\n')
}

async function sendWithResend(env, fields) {
  const replyTo = isEmail(fields.contact) ? fields.contact : undefined
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'CC Portfolio <noreply@cclee-studio.com>',
      to: [env.CONTACT_EMAIL],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: `【My Portfolio 需求評估】${fields.service || '一般'} · ${fields.name}`,
      text: buildInquiryText(fields),
    }),
  })
  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`resend ${res.status}: ${detail}`)
  }
}

async function sendWithFormSubmit(env, fields) {
  const { name, contact, service, message, purposes, materialProgress, timeline, notes } = fields
  const email = isEmail(contact) ? contact : env.CONTACT_EMAIL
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
  const contact = String(payload?.contact || payload?.email || '').trim()
  const service = String(payload?.service || '').trim()
  const message = String(payload?.message || '').trim()
  const materialProgress = String(payload?.materialProgress || '').trim()
  const timeline = String(payload?.timeline || '').trim()
  const notes = String(payload?.notes || '').trim()
  const purposes = payload?.purposes

  if (!name || !contact || !service || !message) {
    return json({ error: 'invalid_fields' }, 400)
  }
  if (!env.CONTACT_EMAIL) {
    return json({ error: 'not_configured' }, 503)
  }

  try {
    const fields = { name, contact, service, message, purposes, materialProgress, timeline, notes }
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
