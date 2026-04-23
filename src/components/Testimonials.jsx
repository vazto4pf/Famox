import { Star } from 'lucide-react';
import { getSiteCopy } from '../content/siteCopy';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

function Testimonials({ language }) {
  const copy = getSiteCopy(language);
  const section = copy.testimonials || {};
  const testimonials = Array.isArray(section.testimonials)
    ? section.testimonials
    : Array.isArray(section.items)
      ? section.items
      : [];

  const ratingLabel = section.ratingBadgeLabel || section.ratingLabel || 'Rated';

  return (
    <section id="testimonials" className="bg-famox-mist py-20 sm:py-24">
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

          {section.ratingValue || section.rating ? (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-famox-orange/20 bg-white px-4 py-2 text-sm font-semibold text-famox-navy shadow-sm">
              <div className="flex items-center gap-0.5 text-famox-orange">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>{ratingLabel}</span>
              <span className="text-famox-orange-deep">{section.ratingValue || section.rating}</span>
            </div>
          ) : null}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const name = testimonial.name || testimonial.author || '';
            const role = testimonial.role || testimonial.location || testimonial.city || '';
            const quote = testimonial.quote || testimonial.text || testimonial.review || '';
            const rating = Number(testimonial.rating || section.defaultRating || 5);
            const initials = testimonial.initials || getInitials(name);

            return (
              <article
                key={testimonial.id || name || index}
                className="flex h-full flex-col rounded-3xl border border-famox-navy/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-famox-orange">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={`${name || index}-star-${starIndex}`}
                        className={`h-4 w-4 ${starIndex < rating ? 'fill-current' : 'text-famox-slate/30'}`}
                      />
                    ))}
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-famox-orange/10 text-sm font-bold text-famox-orange">
                    {initials}
                  </div>
                </div>

                <p className="mt-6 text-sm leading-7 text-famox-slate">“{quote}”</p>

                <div className="mt-6 pt-6">
                  <div className="text-base font-semibold text-famox-navy">{name}</div>
                  {role ? <div className="mt-1 text-sm text-famox-slate">{role}</div> : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
