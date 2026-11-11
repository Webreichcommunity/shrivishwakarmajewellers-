import { useState } from 'react'
import { business } from '../../data.js'

const inputClass =
  'w-full border-0 border-b border-[#441e0b]/25 bg-transparent px-0 py-3 text-sm text-[#441e0b] outline-none transition focus:border-[#441e0b] focus:ring-0'
const labelClass =
  'grid gap-1.5 text-[11px] font-black uppercase tracking-[0.12em] text-[#441e0b]'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  const submit = async (event) => {
    event.preventDefault()
    if (!accessKey) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', accessKey)
    formData.append('subject', 'New website enquiry — Shri Vishwakarma Jewellers')
    formData.append('from_name', 'Shri Vishwakarma Jewellers Website')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()
      if (!data.success) throw new Error('Submission failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="mt-7 grid gap-4" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          <span>Your name *</span>
          <input className={inputClass} name="name" autoComplete="name" required />
        </label>
        <label className={labelClass}>
          <span>Phone number *</span>
          <input className={inputClass} name="phone" type="tel" autoComplete="tel" required />
        </label>
      </div>
      <label className={labelClass}>
        <span>Email address</span>
        <input className={inputClass} name="email" type="email" autoComplete="email" />
      </label>
      <label className={labelClass}>
        <span>What are you looking for?</span>
        <select className={inputClass} name="interest" defaultValue="">
          <option value="" disabled>Select a collection or service</option>
          <option>Gold jewellery</option>
          <option>Diamond jewellery</option>
          <option>Platinum jewellery</option>
          <option>Silver jewellery or articles</option>
          <option>Polki, gemstones or malas</option>
          <option>Custom order or repair</option>
          <option>Other enquiry</option>
        </select>
      </label>
      <label className={labelClass}>
        <span>Message *</span>
        <textarea className={`${inputClass} resize-y`} name="message" rows="4" required />
      </label>
      <input type="checkbox" name="botcheck" className="absolute -left-[9999px] size-px" tabIndex="-1" autoComplete="off" />
      <button
        className="inline-flex min-h-11 max-w-[190px] items-center justify-between gap-5 rounded-sm bg-[#441e0b] px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.1em] text-white disabled:opacity-60"
        type="submit"
        disabled={status === 'sending'}
      >
        <span>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</span>
        <span className="grid size-6 place-items-center rounded-full bg-[#e6d3ce] text-[#441e0b]">→</span>
      </button>
      <div className="min-h-5 text-xs font-bold text-[#6e3920]" role="status">
        {status === 'success' && 'Thank you. Your enquiry has been sent successfully.'}
        {status === 'error' && 'The form could not be sent. Please call or WhatsApp the showroom.'}
        {status === 'unconfigured' && (
          <>
            Online form delivery is being configured. Please email{' '}
            <a href={`mailto:${business.email}`}>{business.email}</a> or WhatsApp us.
          </>
        )}
      </div>
      <small className="text-[11px] leading-5 text-[#8c7163]">
        By submitting, you consent to being contacted about this enquiry. Please
        do not send payment or sensitive identity information through this form.
      </small>
    </form>
  )
}
