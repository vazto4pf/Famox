import { ArrowRight, Clock3, MapPinned, MessageCircle, ShieldCheck } from 'lucide-react'

const logoSrc = `${import.meta.env.BASE_URL}famox-logo.png`
const backgroundSrc = `${import.meta.env.BASE_URL}new-backg.png`

const heroCopy = {
    en: {
        badge: 'Trusted delivery in Lomé',
        title: (
            <>
                <span className="text-famox-orange">Fast,</span> trusted delivery service built for daily movement.
            </>
        ),
        description: (
            <>
                <span className="font-bold text-white">FAMOX</span> helps customers and businesses send packages, food orders, and urgent documents with a cleaner, more professional delivery experience.
            </>
        ),
        orderNow: 'Order Now',
        whatsapp: 'WhatsApp us',
        chips: ['Same-day city delivery', 'Business and personal dispatch', 'Fast WhatsApp response'],
        notes: [
            {
                title: 'Reliable pickup',
                copy: 'From food orders to office parcels, riders move quickly with clear confirmation.',
                icon: Clock3,
            },
            {
                title: 'Wide local coverage',
                copy: 'Built for customers, shops, and businesses moving packages across Lomé.',
                icon: MapPinned,
            },
            {
                title: 'Direct communication',
                copy: 'Customers get a simple request flow, fast replies, and dependable follow-through.',
                icon: MessageCircle,
            },
        ],
        cardTitle: 'Clear process. Fast response.',
        cardLabel: 'FAMOX delivery',
    },
    fr: {
        badge: `Livraison fiable à Lomé`,
        title: (
            <>
                <span className="text-famox-orange">Rapide,</span>{` un service de livraison fiable conçu pour les déplacements quotidiens.`}
            </>
        ),
        description: (
            <>
                <span className="font-bold text-white">FAMOX</span>{` aide les particuliers et les entreprises à envoyer colis, commandes alimentaires et documents urgents avec une expérience de livraison plus claire et plus professionnelle.`}
            </>
        ),
        orderNow: `Commander`,
        whatsapp: `WhatsApp`,
        chips: [`Livraison dans la journée`, `Envois pro et perso`, `Réponse rapide sur WhatsApp`],
        notes: [
            {
                title: `Enlèvement fiable`,
                copy: `Des commandes alimentaires aux colis de bureau, les livreurs se déplacent rapidement avec une confirmation claire.`,
                icon: Clock3,
            },
            {
                title: `Large couverture locale`,
                copy: `Pensé pour les clients, commerces et entreprises qui envoient des colis à travers Lomé.`,
                icon: MapPinned,
            },
            {
                title: `Communication directe`,
                copy: `Les clients bénéficient d'une demande simple, de réponses rapides et d'un suivi fiable.`,
                icon: MessageCircle,
            },
        ],
        cardTitle: `Processus clair. Réponse rapide.`,
        cardLabel: `Livraison FAMOX`,
    },
}

export default function HeroSection({ onOrderClick, language = 'en' }) {
    const currentLanguage = language === 'fr' ? 'fr' : 'en'
    const copy = heroCopy[currentLanguage]

    return (
        <section id="home" className="relative isolate min-h-[100svh] overflow-hidden bg-famox-navy text-white">
            {/* Background image */}
            <img
                src={backgroundSrc}
                alt="FAMOX delivery banner"
                className="absolute inset-0 h-full w-full object-cover object-[84%_center] scale-[1.12] sm:scale-[1.08] md:object-[88%_center] lg:scale-[1.04] lg:object-[90%_center]"
            />

            {/* Gradient overlay — heavier on mobile for readability */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,15,30,0.82)_0%,rgba(2,15,30,0.88)_50%,rgba(2,15,30,0.97)_100%)] lg:bg-[linear-gradient(90deg,rgba(2,15,30,0.92)_0%,rgba(2,15,30,0.74)_50%,rgba(2,15,30,0.22)_100%)]" />

            <div className="section-frame relative z-10 px-5 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:min-h-[92vh] lg:px-8 lg:pt-32">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

                    {/* ── LEFT / TOP: copy ── */}
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:pr-4 space-y-6">

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-famox-orange shadow-[0_10px_25px_rgba(0,0,0,0.18)] backdrop-blur-md">
                            <ShieldCheck size={14} />
                            {copy.badge}
                        </div>

                        {/* Title */}
                        <h1 className="max-w-xl text-4xl font-black leading-[0.96] tracking-[-0.04em] text-white drop-shadow-[0_14px_34px_rgba(0,0,0,0.42)] sm:text-5xl md:text-6xl lg:max-w-2xl lg:text-7xl">
                            {copy.title}
                        </h1>

                        {/* Description */}
                        <p className="max-w-md text-base leading-8 text-white/80 sm:text-lg lg:max-w-xl">
                            {copy.description}
                        </p>

                        {/* CTAs — stacked on mobile, row on sm+ */}
                        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start sm:gap-4">
                            <button
                                onClick={onOrderClick}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-famox-orange px-7 py-4 font-bold text-white shadow-[0_18px_45px_rgba(255,107,53,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-famox-orange-deep sm:w-auto sm:py-3.5"
                            >
                                {copy.orderNow}
                                <ArrowRight size={18} />
                            </button>

                            <a
                                href="https://wa.me/22892000000?text=Hi%20FAMOX%2C%20I%27d%20like%20to%20place%20an%20order."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-white/18 sm:w-auto sm:py-3.5"
                            >
                                {copy.whatsapp}
                                <MessageCircle size={18} />
                            </a>
                        </div>


                    </div>

                    {/* ── RIGHT / BOTTOM: feature note cards — visible on ALL sizes ── */}
                    <div className="grid gap-3 lg:pl-8">
                        {/* Summary card */}
                        <div className="rounded-[1.5rem] border border-white/18 bg-famox-navy/28 px-5 py-4 text-white shadow-[0_20px_48px_rgba(0,0,0,0.14)] backdrop-blur-sm">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-famox-orange">
                                        {copy.cardLabel}
                                    </p>
                                    <p className="mt-2 text-lg font-bold leading-tight text-white">
                                        {copy.cardTitle}
                                    </p>
                                </div>
                                <img
                                    src={logoSrc}
                                    alt="FAMOX logo"
                                    className="h-12 w-12 rounded-[1.1rem] object-cover shadow-[0_12px_26px_rgba(0,0,0,0.24)]"
                                />
                            </div>
                        </div>

                        {/* Feature notes */}
                        {copy.notes.map((note) => {
                            const Icon = note.icon
                            return (
                                <div
                                    key={note.title}
                                    className="rounded-[1.5rem] border border-white/18 bg-famox-navy/28 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.12)] backdrop-blur-sm md:p-5"
                                >
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white">
                                            <Icon size={18} />
                                        </div>
                                        <h3 className="text-base font-bold text-famox-orange">
                                            {note.title}
                                        </h3>
                                    </div>
                                    <p className="text-sm leading-7 text-white/85">
                                        {note.copy}
                                    </p>
                                </div>
                            )
                        })}
                    </div>

                </div>
            </div>
        </section>
    )
}
