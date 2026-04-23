import { useRef, useState } from 'react';
import { ArrowRight, BadgeCheck, CheckCircle2 } from 'lucide-react';
import { getSiteCopy } from '../content/siteCopy';

function Pricing({ language, onOrderClick }) {
  const copy = getSiteCopy(language);
  const section = copy.pricing || {};
  const tiers = Array.isArray(section.tiers) ? section.tiers : [];

  const deliveryTimeLabel = section.deliveryTimeLabel || section.deliveryLabel || 'Delivery time';
  const areasLabel = section.areasLabel || section.zonesLabel || 'Areas';
  const chooseThisOption = section.chooseThisOption || section.chooseOption || 'Choose this option';
  const footerNote = section.footerNote || section.note || '';

  /* ── Mobile carousel state ── */
  const [activeCard, setActiveCard] = useState(0);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const goToCard = (index) => {
    if (!tiers.length) return;
    setActiveCard((index + tiers.length) % tiers.length);
  };

  const onTouchStart = (e) => {
    touchEndX.current = null;
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e) => { touchEndX.current = e.touches[0].clientX; };
  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const d = touchStartX.current - touchEndX.current;
    if (d > 50) goToCard(activeCard + 1);
    else if (d < -50) goToCard(activeCard - 1);
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleChoose = (tier) => {
    if (typeof onOrderClick === 'function') { onOrderClick(tier); return; }
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ── Shared card renderer ── */
  const renderCard = (tier, index) => {
    const isFeatured = Boolean(tier.featured || tier.recommended || tier.popular);
    const tierAreas = Array.isArray(tier.areas)
      ? tier.areas
      : Array.isArray(tier.zones)
        ? tier.zones
        : Array.isArray(tier.coverage)
          ? tier.coverage
          : [];
    const tierFeatures = Array.isArray(tier.features)
      ? tier.features
      : Array.isArray(tier.highlights)
        ? tier.highlights
        : [];
    const ctaText     = tier.ctaText || tier.ctaLabel || chooseThisOption;
    const deliveryTime = tier.deliveryTime || tier.delivery || '';
    const price       = tier.price || tier.amount || '';
    const description = tier.description || tier.summary || '';
    const name        = tier.name || tier.title || '';

    return (
      <article
        key={tier.id || name || index}
        className="flex h-full flex-col rounded-3xl p-7 transition hover:-translate-y-1 hover:shadow-2xl"
        style={{
          backgroundColor: '#001F3F',
          border: isFeatured ? '2px solid #FF6B35' : '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-white">{name}</h3>
            {description ? (
              <p className="mt-2 text-sm leading-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
                {description}
              </p>
            ) : null}
          </div>
          {isFeatured ? (
            <span
              className="shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-white"
              style={{ backgroundColor: '#FF6B35' }}
            >
              Best
            </span>
          ) : null}
        </div>

        {/* Price */}
        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-4xl font-bold tracking-tight text-white">{price}</span>
          {tier.priceSuffix ? (
            <span className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {tier.priceSuffix}
            </span>
          ) : null}
        </div>

        {/* Info pills */}
        <div className="mt-6 space-y-3">
          <div
            className="rounded-2xl px-4 py-3"
            style={{ backgroundColor: '#11345A' }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: '#FF6B35' }}
            >
              {deliveryTimeLabel}
            </div>
            <div className="mt-1 text-sm font-medium text-white">
              {deliveryTime || tier.deliveryTimeText || ''}
            </div>
          </div>

          <div
            className="rounded-2xl px-4 py-3"
            style={{ backgroundColor: '#11345A' }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: '#FF6B35' }}
            >
              {areasLabel}
            </div>
            {tierAreas.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {tierAreas.map((area, ai) => (
                  <span
                    key={`${name || index}-area-${ai}`}
                    className="rounded-full px-3 py-1 text-xs font-medium text-white"
                    style={{ border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(255,255,255,0.06)' }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-1 text-sm font-medium text-white">
                {tier.areasText || tier.coverageText || ''}
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        {tierFeatures.length > 0 ? (
          <ul className="mt-6 space-y-2">
            {tierFeatures.map((feature, fi) => (
              <li
                key={`${name || index}-feature-${fi}`}
                className="flex items-start gap-2 text-sm"
                style={{ color: 'rgba(255,255,255,0.75)' }}
              >
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: '#FF6B35' }} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* CTA */}
        <div className="mt-auto pt-7">
          <button
            type="button"
            onClick={() => handleChoose(tier)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition"
            style={
              isFeatured
                ? { backgroundColor: '#FF6B35', color: '#ffffff' }
                : {
                    backgroundColor: 'transparent',
                    color: '#ffffff',
                    border: '1px solid rgba(255,255,255,0.25)',
                  }
            }
            onMouseEnter={(e) => {
              if (!isFeatured) e.currentTarget.style.borderColor = '#FF6B35';
            }}
            onMouseLeave={(e) => {
              if (!isFeatured) e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)';
            }}
          >
            {ctaText}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </article>
    );
  };

  return (
    <section id="pricing" className="py-20 sm:py-24 bg-famox-mist">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-famox-orange">
            {section.kicker || ''}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-famox-navy sm:text-4xl">
            {section.title || ''}
          </h2>
          <p className="mt-5 text-base leading-7 text-famox-slate sm:text-lg">
            {section.description || ''}
          </p>
        </div>

        {tiers.length > 0 ? (
          <>
            {/* ── MOBILE CAROUSEL (hidden md+) ── */}
            <div className="mt-12 md:hidden">
              <div
                className="overflow-hidden rounded-3xl select-none"
                role="region"
                aria-label="Pricing plans"
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                <div
                  className="flex transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(-${activeCard * 100}%)` }}
                >
                  {tiers.map((tier, index) => (
                    <div key={tier.id || tier.name || index} className="min-w-full">
                      {renderCard(tier, index)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dot indicators */}
              <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Plans">
                {tiers.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={index === activeCard}
                    aria-label={`Plan ${index + 1}`}
                    onClick={() => goToCard(index)}
                    className="h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-famox-orange"
                    style={{
                      width: index === activeCard ? '24px' : '10px',
                      backgroundColor: index === activeCard ? '#FF6B35' : '#CBD5E0',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* ── DESKTOP GRID (hidden mobile, shown md+) ── */}
            <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3">
              {tiers.map((tier, index) => renderCard(tier, index))}
            </div>
          </>
        ) : null}

        {/* Footer note */}
        {footerNote ? (
          <div className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-famox-slate">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-2"
              style={{ border: '1px solid rgba(0,31,63,0.1)', backgroundColor: '#ffffff' }}
            >
              <CheckCircle2 className="h-4 w-4 text-famox-orange" />
              {footerNote}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default Pricing;