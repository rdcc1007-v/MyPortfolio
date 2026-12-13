import { useEffect, useRef, useState } from 'react'
import {
  inquiryServiceOptions,
  inquiryMessageTemplate,
  materialOptions,
  purposeOptions,
  timelineOptions,
} from '../data/services-plans.js'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '/api/contact'

function Icon({ name, size = 17 }) {
  const paths = {
    arrowRight: (
      <>
        <path d="M4 12h15" />
        <path d="m13 5 7 7-7 7" />
      </>
    ),
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

export default function InquiryForm({ preset }) {
  const [state, setState] = useState('idle')
  const [service, setService] = useState('其他需求／尚未決定')
  const [message, setMessage] = useState('')
  const messageEdited = useRef(false)

  useEffect(() => {
    if (!preset?.service) return
    setService(preset.service)
    if (!messageEdited.current) {
      setMessage(inquiryMessageTemplate(preset.service))
    }
  }, [preset])

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('_gotcha')) return
    setState('sending')
    try {
      const purposes = form.querySelectorAll('input[name="purposes"]:checked')
      const purposeList = [...purposes].map((el) => el.value)
      const payload = {
        name: String(data.get('name') || '').trim(),
        contact: String(data.get('contact') || '').trim(),
        service: String(data.get('service') || '').trim(),
        purposes: purposeList,
        materialProgress: String(data.get('materialProgress') || '').trim(),
        timeline: String(data.get('timeline') || '').trim(),
        notes: String(data.get('notes') || '').trim(),
        message: String(data.get('message') || '').trim(),
        gotcha: String(data.get('_gotcha') || ''),
      }
      if (!payload.name || !payload.contact || !payload.service || !payload.message) {
        setState('error')
        return
      }
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error()
      const body = await res.json().catch(() => ({}))
      if (body?.ok === false || body?.error) throw new Error()
      form.reset()
      setService('其他需求／尚未決定')
      setMessage('')
      messageEdited.current = false
      setState('done')
    } catch {
      setState('error')
    }
  }

  return (
    <form className="contact-form inquiry-form" onSubmit={submit}>
      <input className="honeypot" name="_gotcha" tabIndex={-1} autoComplete="off" />
      <label>
        想諮詢的方案
        <select name="service" required value={service} onChange={(e) => setService(e.target.value)}>
          {inquiryServiceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
      <label>
        聯絡人稱呼 / 品牌名稱
        <input name="name" required placeholder="您的稱呼或品牌名稱" />
      </label>
      <label>
        聯絡方式（LINE ID 或 Email）
        <input name="contact" required placeholder="LINE ID 或 Email" />
      </label>
      <fieldset>
        <legend>網站主要目的（可複選）</legend>
        <div className="service-options inquiry-checks">
          {purposeOptions.map((p) => (
            <label key={p}>
              <input type="checkbox" name="purposes" value={p} />
              <span>{p}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>目前素材準備進度</legend>
        <div className="service-options inquiry-radios">
          {materialOptions.map((m, i) => (
            <label key={m}>
              <input type="radio" name="materialProgress" value={m} required={i === 0} />
              <span>{m}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>預計希望上線時間</legend>
        <div className="service-options inquiry-radios">
          {timelineOptions.map((t, i) => (
            <label key={t}>
              <input type="radio" name="timeline" value={t} required={i === 0} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        需求說明
        <textarea
          name="message"
          rows={5}
          required
          placeholder="請描述您的需求…"
          value={message}
          onChange={(e) => {
            messageEdited.current = true
            setMessage(e.target.value)
          }}
        />
      </label>
      <label>
        補充說明或參考網站網址
        <textarea name="notes" rows={3} placeholder="選填；如有參考網站可貼上連結" />
      </label>
      <p className="inquiry-attach-note">如有參考檔案，請於補充說明註明，或直接回信附上（表單暫不提供上傳）。</p>
      <div className="form-bottom">
        <button className="button button-dark" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? '送出中…' : '送出需求評估'}
          <Icon name="arrowRight" size={17} />
        </button>
        <span role="status">
          {state === 'done'
            ? '感謝您的填寫！我將於 24 小時內透過 LINE 或 Email 與您聯繫。'
            : state === 'error'
              ? '表單暫時無法送出，請稍後再試或透過其他方式聯絡。'
              : ''}
        </span>
      </div>
    </form>
  )
}