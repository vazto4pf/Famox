import { ArrowRight, Clock3, Mail, MapPin, Phone, Send, MessageCircle } from 'lucide-react'
import { getSiteCopy } from '../content/siteCopy'

const getText = (value, fallback = '') => {
  if (typeof value === 'string' && value.trim()) return value
  if (typeof value === 'number') return String(value)
  return fallback
}

const iconMap = {
  phone: Phone,
  call: Phone,
  mail: Mail,
  email: Mail,
  map: MapPin,
  location: MapPin,
  clock: Clock3,
  hours: Clock3,
  whatsapp: MessageCircle,
  send: Send,
}

const resolveMethodHref = (method) => {
  if (typeof method?.href === 'string' && method.href.trim()) return method.href
  if (typeof method?.url === 'string' && method.url.trim()) return method.url
  if (method?.type === 'phone' && method?.value) return `tel:${method.value}`
  if (method?.type === 'email' && method?.value) return `mailto:${method.value}`
  if (method?.type === 'whatsapp' && method?.value) return method.value
  return '#'
}

export default function Contact({ language }) {
  const copy = getSiteCopy(language)
  const contact = copy.contact ?? {}

  const methods = Array.isArray(contact.methods)
    ? contact.methods
    : Array.isArray(contact.contactMethods)
      ? contact.contactMethods
      : []

  const hours = Array.isArray(contact.businessHours)
    ? contact.businessHours
    : Array.isArray(contact.hours)
      ? contact.hours
      : []

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-famox-orange">
            {getText(contact.kicker ?? contact.badgeLabel, 'Contact')}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-famox-navy sm:text-5xl">
            {getText(contact.title, 'Get in touch')}
          </h2>
          <p className="mt-4 text-lg leading-8 text-famox-slate">
            {getText(contact.description, 'Reach out for a quote, order updates, or general questions.')}
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-famox-navy/10 bg-famox-mist p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-famox-orange/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-famox-orange">
                {getText(contact.badgeLabel, 'Fast reply')}
              </span>
              <span className="text-sm text-famox-slate">
                {getText(contact.badgeText, 'We usually reply within a few minutes.')}
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {methods.map((method, index) => {
                const iconKey = (method?.icon || method?.type || '').toString().toLowerCase()
                const Icon = iconMap[iconKey] || Send
                const href = resolveMethodHref(method)
                const label = getText(method?.label ?? method?.title ?? method?.name, `Method ${index + 1}`)
                const value = getText(method?.value ?? method?.text ?? method?.description, '')

                const content = (
                  <>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-famox-orange shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-famox-navy">{label}</p>
                      {value ? <p className="mt-1 break-words text-sm leading-6 text-famox-slate">{value}</p> : null}
                    </div>
                  </>
                )

                const className =
                  'flex h-full items-start gap-4 rounded-2xl border border-famox-navy/10 bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md'

                if (href && href !== '#') {
                  return (
                    <a key={`${label}-${index}`} href={href} className={className} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}>
                      {content}
                    </a>
                  )
                }

                return (
                  <div key={`${label}-${index}`} className={className}>
                    {content}
                  </div>
                )
              })}
            </div>

            <div className="mt-8 rounded-2xl bg-famox-navy px-5 py-5 text-white sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-famox-orange">
                {getText(contact.businessHoursHeading ?? contact.hoursHeading, 'Business hours')}
              </p>
              <div className="mt-4 grid gap-3">
                {hours.length > 0 ? (
                  hours.map((item, index) => (
                    <div key={`${item?.day ?? item?.label ?? index}`} className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-b-0 last:pb-0">
                      <span className="text-sm text-white/85">{getText(item?.day ?? item?.label ?? item?.title, `Day ${index + 1}`)}</span>
                      <span className="text-sm font-medium text-white">{getText(item?.time ?? item?.value ?? item?.hours, '')}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm leading-6 text-white/80">
                    {getText(contact.businessHoursText ?? contact.hoursText, 'Open daily.')}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-famox-orange/20 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-famox-orange shadow-sm">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-famox-orange">
                  {getText(contact.ctaKicker ?? contact.ctaLabel, 'Need help now?')}
                </p>
                <p className="mt-1 text-sm text-famox-slate">
                  {getText(contact.ctaText, 'Send us a message and we will answer as soon as possible.')}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <p className="text-sm font-medium text-famox-navy">
                {getText(contact.contactMethodsHeading ?? contact.methodsHeading, 'Contact methods')}
              </p>

              <div className="space-y-3">
                {methods.slice(0, 3).map((method, index) => {
                  const label = getText(method?.label ?? method?.title ?? method?.name, `Method ${index + 1}`)
                  const value = getText(method?.value ?? method?.text ?? method?.description, '')
                  const href = resolveMethodHref(method)

                  return (
                    <a
                      key={`cta-${label}-${index}`}
                      href={href}
                      className="flex items-center justify-between rounded-2xl border border-famox-navy/10 bg-white px-4 py-3 text-sm font-medium text-famox-navy transition hover:border-famox-orange/20 hover:text-famox-orange-deep"
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                    >
                      <span>{label}</span>
                      <span className="max-w-[55%] truncate text-famox-slate">{value}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            <a
              href={getText(contact.ctaHref ?? contact.primaryHref ?? '#')}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-famox-orange px-6 py-3 text-sm font-semibold text-white transition hover:bg-famox-orange-deep"
            >
              {getText(contact.ctaButtonText ?? contact.ctaButtonLabel ?? contact.buttonText, 'Contact us')}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
