import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

const logoSrc = `${import.meta.env.BASE_URL}famox-logo.png`

const headerCopy = {
    en: {
        navItems: [
            { label: 'Services', id: 'services' },
            { label: 'Why FAMOX', id: 'why-famox' },
            { label: 'How It Works', id: 'how-it-works' },
            { label: 'Pricing', id: 'pricing' },
        ],
        orderNow: 'Order Now',
        language: 'Language',
        switchToEnglish: 'Switch to English',
        switchToFrench: 'Passer au français',
    },
    fr: {
        navItems: [
            { label: 'Services', id: 'services' },
            { label: 'Pourquoi FAMOX', id: 'why-famox' },
            { label: 'Comment ça marche', id: 'how-it-works' },
            { label: 'Tarifs', id: 'pricing' },
        ],
        orderNow: 'Commander',
        language: 'Langue',
        switchToEnglish: 'Passer à l’anglais',
        switchToFrench: 'Passer au français',
    },
}

export default function Header({ onOrderClick, language = 'en', onLanguageChange }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isVisible, setIsVisible] = useState(true)
    const lastScrollY = useRef(0)
    const currentLanguage = language === 'fr' ? 'fr' : 'en'
    const copy = headerCopy[currentLanguage]

    useEffect(() => {
        const handleVisibility = () => {
            const currentScrollY = window.scrollY

            // Always show when near top
            if (currentScrollY < 24) {
                setIsVisible(true)
                lastScrollY.current = currentScrollY
                return
            }

            // Always show when mobile menu is open
            if (mobileMenuOpen) {
                setIsVisible(true)
                lastScrollY.current = currentScrollY
                return
            }

            // Hide on scroll down, show on scroll up — same on all viewports
            if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
                setIsVisible(false)
            } else if (currentScrollY < lastScrollY.current) {
                setIsVisible(true)
            }

            lastScrollY.current = currentScrollY
        }

        handleVisibility()

        window.addEventListener('scroll', handleVisibility, { passive: true })

        return () => {
            window.removeEventListener('scroll', handleVisibility)
        }
    }, [mobileMenuOpen])

    const scrollToSection = (id) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setMobileMenuOpen(false)
        }
    }

    const toggleMobileMenu = () => {
        setIsVisible(true)
        setMobileMenuOpen((prev) => !prev)
    }

    const handleLanguageChange = (nextLanguage) => {
        onLanguageChange?.(nextLanguage)
        setMobileMenuOpen(false)
    }

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-300 sm:px-4 sm:pt-4 ${isVisible ? 'translate-y-0' : '-translate-y-[calc(100%+1.5rem)]'
                }`}
        >
            <div className="section-frame">
                <div className="rounded-[1.75rem] border border-white/18 bg-famox-navy/72 px-4 py-2.5 text-white shadow-[0_22px_55px_rgba(0,0,0,0.28)] backdrop-blur-xl md:border-famox-navy/10 md:bg-white/92 md:px-5">
                    <div className="flex items-center justify-between gap-3">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="flex items-center"
                            aria-label="Go to top of page"
                        >
                            <img
                                src={logoSrc}
                                alt="FAMOX logo"
                                className="h-14 w-14 rounded-[1.4rem] object-cover shadow-lg sm:h-16 sm:w-16 md:h-20 md:w-20"
                            />
                        </button>

                        <nav className="hidden items-center gap-8 md:flex">
                            {copy.navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => scrollToSection(item.id)}
                                    className="text-sm font-bold tracking-[0.04em] text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] transition-colors hover:text-famox-orange md:text-famox-navy md:drop-shadow-none md:hover:text-famox-orange-deep"
                                >
                                    {item.label}
                                </button>
                            ))}
                        </nav>

                        <div className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1 md:flex">
                            <button
                                type="button"
                                onClick={() => handleLanguageChange('en')}
                                className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-all ${currentLanguage === 'en'
                                    ? 'bg-white text-famox-navy shadow-[0_8px_18px_rgba(0,0,0,0.12)]'
                                    : 'text-white/85 hover:bg-white/10'
                                    }`}
                                aria-pressed={currentLanguage === 'en'}
                                aria-label={copy.switchToEnglish}
                            >
                                EN
                            </button>
                            <button
                                type="button"
                                onClick={() => handleLanguageChange('fr')}
                                className={`rounded-full px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-all ${currentLanguage === 'fr'
                                    ? 'bg-white text-famox-navy shadow-[0_8px_18px_rgba(0,0,0,0.12)]'
                                    : 'text-white/85 hover:bg-white/10'
                                    }`}
                                aria-pressed={currentLanguage === 'fr'}
                                aria-label={copy.switchToFrench}
                            >
                                FR
                            </button>
                        </div>

                        <button
                            onClick={onOrderClick}
                            className="hidden rounded-full bg-famox-orange px-6 py-2.5 text-sm font-bold text-white shadow-[0_16px_38px_rgba(255,107,53,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-famox-orange-deep md:block md:text-famox-navy"
                        >
                            {copy.orderNow}
                        </button>

                        <button
                            onClick={toggleMobileMenu}
                            className="rounded-xl bg-white/92 p-2 text-famox-navy shadow-[0_10px_24px_rgba(0,31,63,0.12)] transition-colors hover:text-famox-orange-deep md:hidden"
                            aria-label="Toggle mobile menu"
                        >
                            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>

                    {mobileMenuOpen && (
                        <nav className="mt-4 rounded-[1.5rem] border border-white/10 bg-famox-navy/20 px-4 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.24)] md:hidden">
                            <div className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
                                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                                    {copy.language}
                                </span>
                                <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1">
                                    <button
                                        type="button"
                                        onClick={() => handleLanguageChange('en')}
                                        className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] transition-all ${currentLanguage === 'en'
                                            ? 'bg-white text-famox-navy'
                                            : 'text-white/85'
                                            }`}
                                        aria-pressed={currentLanguage === 'en'}
                                        aria-label={copy.switchToEnglish}
                                    >
                                        EN
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleLanguageChange('fr')}
                                        className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] transition-all ${currentLanguage === 'fr'
                                            ? 'bg-white text-famox-navy'
                                            : 'text-white/85'
                                            }`}
                                        aria-pressed={currentLanguage === 'fr'}
                                        aria-label={copy.switchToFrench}
                                    >
                                        FR
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                {copy.navItems.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => scrollToSection(item.id)}
                                        className="rounded-xl px-3 py-3 text-left font-medium text-white transition-colors hover:bg-white/5 hover:text-famox-orange"
                                    >
                                        {item.label}
                                    </button>
                                ))}
                                <button
                                    onClick={() => {
                                        onOrderClick()
                                        setMobileMenuOpen(false)
                                    }}
                                    className="mt-3 w-full rounded-full bg-famox-orange py-3 font-semibold text-white transition-colors hover:bg-famox-orange-deep"
                                >
                                    {copy.orderNow}
                                </button>
                            </div>
                        </nav>
                    )}
                </div>
            </div>
        </header>
    )
}
