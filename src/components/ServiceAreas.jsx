import { MapPin } from 'lucide-react';
import { getSiteCopy } from '../content/siteCopy';

function ServiceAreas({ language }) {
  const copy = getSiteCopy(language);
  const section = copy.serviceAreas || {};
  const zones = Array.isArray(section.zones) ? section.zones : [];

  return (
    <section id="service-areas" className="py-20 sm:py-24">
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

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {zones.map((zone, index) => {
            const zoneTitle = zone.title || zone.name || '';
            const neighborhoods = Array.isArray(zone.neighborhoods)
              ? zone.neighborhoods
              : Array.isArray(zone.items)
                ? zone.items
                : Array.isArray(zone.areas)
                  ? zone.areas
                  : [];

            return (
              <article
                key={zone.id || zoneTitle || index}
                className="rounded-3xl border border-famox-navy/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-famox-orange/10 text-famox-orange">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-famox-navy">{zoneTitle}</h3>
                    {zone.subtitle ? (
                      <p className="mt-1 text-sm text-famox-slate">{zone.subtitle}</p>
                    ) : null}
                  </div>
                </div>

                {neighborhoods.length > 0 ? (
                  <ul className="mt-6 space-y-3">
                    {neighborhoods.map((neighborhood, neighborhoodIndex) => (
                      <li
                        key={`${zoneTitle || index}-neighborhood-${neighborhoodIndex}`}
                        className="flex items-start gap-2 text-sm text-famox-navy"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-famox-orange" />
                        <span>{neighborhood}</span>
                      </li>
                    ))}
                  </ul>
                ) : zone.description ? (
                  <p className="mt-6 text-sm leading-6 text-famox-slate">{zone.description}</p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServiceAreas;
