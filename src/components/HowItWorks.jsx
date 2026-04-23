import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getSiteCopy } from '../content/siteCopy';

/* ─── Step icon shapes (one per step index) ─────────────────────────────── */
const StepIcon = ({ index }) => {
  const icons = [
    /* Step 1 – clipboard / order */
    <svg key="order" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
    </svg>,
    /* Step 2 – checkmark / confirm */
    <svg key="confirm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>,
    /* Step 3 – truck / deliver */
    <svg key="deliver" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="M1 3h15v13H1z" />
      <path d="M16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>,
  ];
  return icons[index % icons.length];
};

function HowItWorks({ language }) {
  const copy = getSiteCopy(language);
  const section = copy.howItWorks || {};
  const steps = Array.isArray(section.steps)
    ? section.steps
    : Array.isArray(section.items)
      ? section.items
      : [];

  const [activeStep, setActiveStep] = useState(0);
  const carouselRef = useRef(null);
  const scrollFrameRef = useRef(null);

  useEffect(() => {
    if (activeStep >= steps.length) {
      setActiveStep(0);
    }
  }, [activeStep, steps.length]);

  useEffect(() => {
    return () => {
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
      }
    };
  }, []);

  const stepLabel = section.stepBadgeLabel || section.stepLabel || section.badgeLabel || section.stepBadge || 'Step';
  const ariaLabel = section.carouselAriaLabel || section.ariaLabel || section.title || 'How it works';

  const hasSteps = steps.length > 0;

  const goToStep = (stepIndex) => {
    if (!hasSteps) return;

    const nextIndex = (stepIndex + steps.length) % steps.length;
    setActiveStep(nextIndex);

    const container = carouselRef.current;
    if (!container) return;

    const target = container.querySelector(`[data-step-index="${nextIndex}"]`);
    if (target?.scrollIntoView) {
      target.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const goPrevious = () => goToStep(activeStep - 1);
  const goNext = () => goToStep(activeStep + 1);

  const updateActiveStepFromScroll = () => {
    if (!carouselRef.current) return;

    const container = carouselRef.current;
    const cards = Array.from(container.querySelectorAll('[data-step-index]'));
    if (cards.length === 0) return;

    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIndex = activeStep;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const distance = Math.abs(cardCenter - containerCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = Number(card.dataset.stepIndex || 0);
      }
    });

    setActiveStep((current) => (current === closestIndex ? current : closestIndex));
  };

  const onScroll = () => {
    if (scrollFrameRef.current !== null) return;

    scrollFrameRef.current = window.requestAnimationFrame(() => {
      scrollFrameRef.current = null;
      updateActiveStepFromScroll();
    });
  };

  return (
    <section id="how-it-works" className="bg-famox-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section header ── */}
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

        {hasSteps ? (
          <div className="mt-12">
            {/* Mobile swipe carousel */}
            <div className="md:hidden">
              <div
                ref={carouselRef}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [scroll-behavior:smooth] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                role="region"
                aria-label={ariaLabel}
                style={{ WebkitOverflowScrolling: 'touch' }}
                onScroll={onScroll}
              >
                {steps.map((step, index) => (
                  <article
                    key={step.id || step.title || index}
                    data-step-index={index}
                    className="min-w-[86%] snap-center select-none"
                    aria-label={`${stepLabel} ${index + 1}`}
                  >
                    <div
                      className="flex h-full flex-col items-center rounded-3xl px-8 py-12 text-center shadow-sm"
                      style={{ backgroundColor: '#001F3F' }}
                    >
                      <div
                        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full"
                        style={{ backgroundColor: '#11345A' }}
                      >
                        <span style={{ color: '#FF6B35' }}>
                          <StepIcon index={index} />
                        </span>
                      </div>

                      <span
                        className="mb-6 inline-block rounded-lg px-5 py-2 text-xs font-bold uppercase tracking-widest text-white"
                        style={{ backgroundColor: '#FF6B35' }}
                      >
                        {stepLabel} {index + 1}
                      </span>

                      <h3 className="text-2xl font-bold text-white">
                        {step.title || ''}
                      </h3>

                      <p className="mt-4 text-sm leading-7" style={{ color: 'rgba(255,255,255,0.68)' }}>
                        {step.description || ''}
                      </p>

                      {step.detail ? (
                        <p className="mt-5 text-sm font-medium" style={{ color: '#FF6B35' }}>
                          {step.detail}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Steps">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    role="tab"
                    aria-selected={index === activeStep}
                    aria-label={`${stepLabel} ${index + 1}`}
                    onClick={() => goToStep(index)}
                    className="h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-famox-orange"
                    style={{
                      width: index === activeStep ? '24px' : '10px',
                      backgroundColor: index === activeStep ? '#FF6B35' : '#CBD5E0',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Desktop grid */}
            <div className="mt-8 hidden gap-6 md:grid md:grid-cols-3">
              {steps.map((step, index) => (
                <article
                  key={step.id || step.title || index}
                  className="rounded-3xl border border-famox-navy/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  style={{ backgroundColor: '#001F3F' }}
                >
                  <div
                    className="mb-5 flex h-14 w-14 items-center justify-center rounded-full"
                    style={{ backgroundColor: '#11345A' }}
                  >
                    <span style={{ color: '#FF6B35' }}>
                      <StepIcon index={index} />
                    </span>
                  </div>

                  <span
                    className="inline-block rounded-lg px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white"
                    style={{ backgroundColor: '#FF6B35' }}
                  >
                    {stepLabel} {index + 1}
                  </span>

                  <h3 className="mt-5 text-xl font-semibold text-white">
                    {step.title || ''}
                  </h3>
                  <p className="mt-3 text-sm leading-6" style={{ color: 'rgba(255,255,255,0.68)' }}>
                    {step.description || ''}
                  </p>
                  {step.detail ? (
                    <p className="mt-4 text-sm font-medium" style={{ color: '#FF6B35' }}>
                      {step.detail}
                    </p>
                  ) : null}
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/80">
                    <span>{section.desktopCtaText || section.ctaText || ''}</span>
                    <ArrowRight className="h-4 w-4" style={{ color: '#FF6B35' }} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default HowItWorks;
