import {
  ArrowRight,
  BadgeCheck,
  Car,
  Clock3,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react'
import { getSiteCopy } from '../content/siteCopy'

const SERVICE_ICON_MAP = {
  car: Car,
  sedan: Car,
  suv: Car,
  hatchback: Car,
  coupe: Car,
  truck: Truck,
  van: Truck,
  pickup: Truck,
  cleaning: Sparkles,
  detail: Sparkles,
  premium: ShieldCheck,
  protection: ShieldCheck,
  badge: BadgeCheck,
  fast: Clock3,
  express: Clock3,
  wrench: Wrench,
  repair: Wrench,
}

const FALLBACK_ICONS = [Car, Truck, Sparkles, ShieldCheck, BadgeCheck, Clock3, Wrench]

function getServiceIcon(service, index) {
  const key =
    service?.icon ||
    service?.iconName ||
    service?.iconKey ||
    service?.slug ||
    service?.id ||
    ''
  return SERVICE_ICON_MAP[String(key).toLowerCase()] || FALLBACK_ICONS[index % FALLBACK_ICONS.length]
}

function Services({ language, onOrderClick }) {
  const copy = getSiteCopy(language)
  const section = copy.services || {}
  const services = Array.isArray(section.services)
    ? section.services
    : Array.isArray(section.cards)
      ? section.cards
      : []

  const handleOrderClick = (service) => {
    if (typeof onOrderClick === 'function') {
      onOrderClick(service)
      return
    }

    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="services" className="bg-famox-mist py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-[0.8rem] font-semibold uppercase tracking-[0.34em] text-famox-orange sm:text-sm">
            {section.kicker || ''}
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-[-0.05em] text-famox-navy sm:text-4xl lg:text-5xl">
            {section.title || ''}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-famox-slate sm:text-lg">
            {section.description || ''}
          </p>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-famox-navy/10 bg-white px-5 py-5 text-base leading-8 text-famox-slate shadow-card sm:px-6 sm:py-6">
          {section.helperText || ''}
        </div>

        <div
          className="-mx-4 mt-10 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
        >
          <div className="flex snap-x snap-mandatory gap-5 pr-4 sm:pr-6 lg:pr-8">
            {services.map((service, index) => {
              const Icon = getServiceIcon(service, index)
              const badgeLabel = service.badgeLabel || service.badge || section.badgeLabel || ''
              const ctaText = service.ctaText || section.ctaText || section.buttonText || 'Order now'

              return (
                <article
                  key={service.id || service.title || index}
                  className="group relative w-[86vw] shrink-0 snap-start overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-famox-navy/10 sm:w-[340px] lg:w-[380px]"
                >
                  <div className="relative min-h-[220px] bg-famox-navy px-6 pb-7 pt-6 text-white sm:min-h-[240px]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/18 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                        <Icon className="h-6 w-6" />
                      </div>

                      {badgeLabel ? (
                        <span className="rounded-full border border-white/35 bg-white/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/90">
                          {badgeLabel}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-14">
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-famox-orange">
                        FAMOX
                      </p>
                      <h3 className="mt-3 text-2xl font-black tracking-[-0.05em] text-white sm:text-[2rem]">
                        {service.title || ''}
                      </h3>
                    </div>
                  </div>

                  <div className="flex h-[calc(100%-220px)] flex-col bg-white px-6 py-6 sm:h-[calc(100%-240px)]">
                    <p className="text-base leading-8 text-famox-slate">
                      {service.description || ''}
                    </p>

                    {Array.isArray(service.highlights) && service.highlights.length > 0 ? (
                      <ul className="mt-5 space-y-3">
                        {service.highlights.map((highlight, highlightIndex) => (
                          <li
                            key={`${service.id || service.title || index}-highlight-${highlightIndex}`}
                            className="flex items-start gap-2 text-sm leading-6 text-famox-navy"
                          >
                            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-famox-orange" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {service.note ? (
                      <p className="mt-5 text-sm font-medium text-famox-navy">{service.note}</p>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => handleOrderClick(service)}
                      className="mt-auto inline-flex items-center gap-2 pt-6 text-left text-base font-semibold text-famox-orange transition-colors hover:text-famox-orange-deep"
                    >
                      {ctaText}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
