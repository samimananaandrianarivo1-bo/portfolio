import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { NAV_ITEMS } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import SocialLinks from './SocialLinks'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    const handleResize = (event) => {
      if (event.matches) setIsOpen(false)
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)')

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleResize)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleResize)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled || isOpen
          ? 'border-white/[0.08] bg-ink/80 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="section-shell flex h-16 items-center justify-between lg:h-20"
      >
        <a
          href="#accueil"
          className="group flex items-center gap-2.5"
          onClick={closeMenu}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] font-display text-sm font-bold text-cyan-300 transition-colors group-hover:border-cyan-300/40">
            A<span className="text-violet-400">.</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            ANDRY<span className="text-cyan-400">.</span>
          </span>
          <span className="sr-only">Retour à l'accueil</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id

            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-white/[0.06] text-white ring-1 ring-inset ring-white/10'
                      : 'text-slate-400 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="ml-1.5 h-1 w-1 rounded-full bg-cyan-400"
                    />
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] px-4 py-2.5 text-[13px] font-medium text-cyan-200 transition duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/[0.12] hover:text-white"
          >
            Me contacter
            <FiArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/30 hover:text-white lg:hidden"
        >
          {isOpen ? (
            <FiX aria-hidden="true" className="h-5 w-5" />
          ) : (
            <FiMenu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="section-shell flex max-h-[calc(100svh-4rem)] flex-col overflow-y-auto py-5">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id

                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-cyan-400/[0.08] text-cyan-200 ring-1 ring-inset ring-cyan-400/15'
                            : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? 'bg-cyan-400' : 'bg-slate-700'
                          }`}
                        />
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-5 border-t border-white/[0.08] pt-5">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-ink transition hover:bg-cyan-300"
                >
                  Me contacter
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <SocialLinks className="mt-4" />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
