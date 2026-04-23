import {
  BadgeCheck,
  Car,
  Clock3,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { getSiteCopy } from '../content/siteCopy';

const BENEFIT_ICON_MAP = {
  car: Car,
  truck: Truck,
  speed: Clock3,
  fast: Clock3,
  shield: ShieldCheck,
  safety: ShieldCheck,
  sparkle: Sparkles,
  clean: Sparkles,
  star: Star,
  badge: BadgeCheck,
  check: BadgeCheck,
};

const FALLBACK_ICONS = [ShieldCheck, Sparkles, Car, Truck, BadgeCheck, Clock3, Star];

function getBenefitIcon(benefit, index) {
  const key =
    benefit?.icon ||
    benefit?.iconName ||
    benefit?.iconKey ||
    benefit?.slug ||
    benefit?.id ||
    '';
  return BENEFIT_ICON_MAP[String(key).toLowerCase()] || FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

function WhyChooseFamox({ language }) {
  const copy = getSiteCopy(language);
  const section = copy.whyChoose || {};
  const benefits = Array.isArray(section.benefits) ? section.benefits : [];

  const takeawayLabel =
    section.takeawayBadgeLabel || section.takeawayLabel || section.badgeLabel || 'Why Famox';
  const takeawayText = section.takeawayText || section.takeaway || '';

  return (
    <section id="why-choose-famox" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = getBenefitIcon(benefit, index);
            const benefitTitle = benefit.title || benefit.name || '';
            const benefitDescription = benefit.description || benefit.detail || '';

            return (
              <article
                key={benefit.id || benefitTitle || index}
                className="rounded-3xl border border-famox-navy/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-famox-orange/10 text-famox-orange">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-famox-navy">{benefitTitle}</h3>
                <p className="mt-3 text-sm leading-6 text-famox-slate">{benefitDescription}</p>
              </article>
            );
          })}
        </div>


      </div>
    </section>
  );
}

export default WhyChooseFamox;
