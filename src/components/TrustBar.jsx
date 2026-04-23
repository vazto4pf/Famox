import { getSiteCopy } from '../content/siteCopy'

function TrustBar({ language }) {
  const copy = getSiteCopy(language)
  const section = copy.trustBar || {}
  const groups = Array.isArray(section.groups) ? section.groups : []

  return (
    <section className="border-y border-famox-navy/8 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-famox-orange sm:text-sm">
            {section.kicker || ''}
          </p>

          <h2 className="mt-4 text-[2rem] font-black leading-[1.1] tracking-[-0.03em] text-famox-navy sm:text-4xl lg:text-5xl">
            {section.title || ''}
          </h2>

          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-famox-slate sm:text-lg">
            {section.description || ''}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {groups.map((group, index) => {
            const groupName = group.name || group.title || group.label || ''

            return (
              <div
                key={group.id || groupName || index}
                className="flex flex-col items-center justify-center rounded-[1.75rem] border border-famox-navy/10 bg-white px-2 py-6 text-center shadow-sm"
              >
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-famox-orange">
                  FAMOX
                </p>
                <div className="mt-2 text-sm font-bold text-famox-navy sm:text-base">
                  {groupName}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TrustBar
