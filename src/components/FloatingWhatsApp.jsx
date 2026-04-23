import { MessageCircle } from 'lucide-react'
import { getSiteCopy } from '../content/siteCopy'

const normalizePhoneNumber = (value) => String(value || '').replace(/[^\d]/g, '')

const getText = (value, fallback = '') => {
  if (typeof value === 'string' && value.trim()) return value
  if (typeof value === 'number') return String(value)
  return fallback
}

export default function FloatingWhatsApp({ language }) {
  const copy = getSiteCopy(language)
  const floating = copy.floatingWhatsApp ?? {}

  const number = normalizePhoneNumber(
    floating.whatsappNumber
      ?? floating.phoneNumber
      ?? floating.contactNumber
      ?? copy.whatsappNumber
      ?? copy.contact?.whatsappNumber
      ?? '',
  )

  const ariaLabel = getText(floating.ariaLabel ?? floating.label, 'Chat on WhatsApp')
  const title = getText(floating.title ?? floating.tooltip, 'Send us a message')
  const message = getText(
    floating.message ?? floating.prefilledMessage ?? floating.text,
    'Hello, I would like to know more about your services.',
  )

  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={ariaLabel}
      title={title}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-200"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}