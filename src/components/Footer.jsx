import { Globe, Mail, Send, Phone, MapPin, Music2, AtSign } from 'lucide-react'
import { getSiteCopy } from '../content/siteCopy'

const logoSrc = `${import.meta.env.BASE_URL}famox-logo.png`

const year = new Date().getFullYear()

const getText = (value, fallback = '') => {
  if (typeof value === 'string' && value.trim()) return value
  if (typeof value === 'number') return String(value)
  return fallback
}

const renderLinkLabel = (item, fallback) =>
  getText(item?.label ?? item?.name ?? item?.title ?? item?.text, fallback)

const renderHref = (item, fallback) =>
  getText(item?.href ?? item?.url ?? item?.to, fallback)

/* Map icon keys → Lucide components */
const iconMap = {
  facebook:  Globe,
  instagram: AtSign,
  linkedin:  Globe,
  mail:      Mail,
  email:     Mail,
  phone:     Phone,
  map:       MapPin,
  location:  MapPin,
  send:      Send,
  whatsapp:  Send,
  tiktok:    Music2,
}

export default function Footer({ language }) {
  const copy    = getSiteCopy(language)
  const footer  = copy.footer ?? {}

  const quickLinks = Array.isArray(footer.quickLinks)
    ? footer.quickLinks
    : Array.isArray(footer.navItems)
      ? footer.navItems
      : []

  const policies = Array.isArray(footer.policies)
    ? footer.policies
    : Array.isArray(footer.policyLinks)
      ? footer.policyLinks
      : []

  const socialLinks = Array.isArray(footer.socialLinks)
    ? footer.socialLinks
    : []

  /* Business hours — support both array and string */
  const businessHoursArr = Array.isArray(footer.businessHours)
    ? footer.businessHours
    : typeof footer.businessHours === 'string' && footer.businessHours
      ? [{ label: footer.businessHours }]
      : []

  const emergencyText = getText(footer.emergencyText, '')

  const rightsText = getText(
    footer.rightsText ?? footer.rights ?? footer.copyright,
    `© ${year} FAMOX. All rights reserved.`
  ).replace('{year}', year)

  const deliveryNote = getText(footer.deliveryNote ?? footer.note, '')

  /* ── BG: dark navy matching the image ── */
  const BG = '#0D1B2E'

  return (
    <footer style={{ backgroundColor: BG, color: '#ffffff' }}>
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-0 sm:px-8 lg:px-10">

        {/* ── Main grid ────────────────────────────────────────────── */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">

          {/* Col 1 – Logo + description */}
          <div className="space-y-5">
            <div className="flex items-center">
              <img src={logoSrc} alt="Famox" className="h-16 w-auto" />
            </div>
            <p className="max-w-xs text-sm leading-7" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {getText(
                footer.description,
                'Fast and reliable delivery service in Lome, Togo.'
              )}
            </p>
          </div>

          {/* Col 2 – Quick Links */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-white">
              {getText(footer.quickLinksHeading, 'Quick Links')}
            </h2>
            <ul className="space-y-3">
              {quickLinks.map((item, i) => (
                <li key={i}>
                  <a
                    href={renderHref(item, '#')}
                    className="text-sm transition"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                  >
                    {renderLinkLabel(item, `Link ${i + 1}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 – Business Hours + Follow Us */}
          <div className="space-y-6">
            {/* Business Hours */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white">
                {getText(footer.businessHoursHeading, 'Business Hours')}
              </h2>
              <ul className="space-y-1">
                {businessHoursArr.map((item, i) => (
                  <li
                    key={i}
                    className="text-sm"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                  >
                    {getText(item.label ?? item.text ?? item, '')}
                  </li>
                ))}
              </ul>
              {emergencyText ? (
                <p
                  className="text-sm font-semibold"
                  style={{ color: '#FF6B35' }}
                >
                  {emergencyText}
                </p>
              ) : null}
            </div>

            {/* Follow Us */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white">
                {getText(footer.followUsHeading, 'Follow Us')}
              </h2>
              <div className="flex items-center gap-5">
                {socialLinks.map((item, i) => {
                  const Icon = iconMap[(item?.icon || item?.type || '').toString().toLowerCase()] || Globe
                  const href = renderHref(item, '#')
                  const label = renderLinkLabel(item, `social-${i + 1}`)
                  return (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={label}
                      className="transition"
                      style={{ color: 'rgba(255,255,255,0.75)' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#FF6B35')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Col 4 – Policies (desktop only, merged on mobile into bottom bar) */}
          <div className="hidden space-y-4 lg:block">
            <h2 className="text-base font-bold text-white">
              {getText(footer.policyHeading, 'Policies')}
            </h2>
            <ul className="space-y-3">
              {policies.map((item, i) => (
                <li key={i}>
                  <a
                    href={renderHref(item, '#')}
                    className="text-sm transition"
                    style={{ color: 'rgba(255,255,255,0.7)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                  >
                    {renderLinkLabel(item, `Policy ${i + 1}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ───────────────────────────────────────────── */}
        <div
          className="mt-12 py-6 text-sm"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          {/* Mobile: policy links row */}
          {policies.length > 0 ? (
            <div className="mb-3 flex flex-wrap gap-4 lg:hidden">
              {policies.map((item, i) => (
                <a
                  key={i}
                  href={renderHref(item, '#')}
                  className="transition"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                >
                  {renderLinkLabel(item, `Policy ${i + 1}`)}
                </a>
              ))}
            </div>
          ) : null}

          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p style={{ color: 'rgba(255,255,255,0.55)' }}>{rightsText}</p>
            {deliveryNote ? (
              <p style={{ color: 'rgba(255,255,255,0.55)' }}>{deliveryNote}</p>
            ) : null}
          </div>
        </div>

      </div>
    </footer>
  )
}
