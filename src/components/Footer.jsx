import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi'
import { NAV_ITEMS, PROFILE } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-slate-950/40">
      <div className="section-shell py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <a
              href="#accueil"
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] font-display text-sm font-bold text-cyan-300">
                A<span className="text-violet-400">.</span>
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                ANDRY<span className="text-cyan-400">.</span>
              </span>
              <span className="sr-only">Retour à l'accueil</span>
            </a>

            <p className="mt-5 font-display text-base font-medium text-white">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase leading-5 tracking-[0.16em] text-slate-400">
              {PROFILE.role}
            </p>

            <SocialLinks className="mt-5" />
          </div>

          <nav aria-label="Navigation de pied de page">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-xs text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
              Formation
            </p>
            <p className="mt-4 text-xs leading-6 text-slate-400">
              {PROFILE.degree}
            </p>
            <p className="mt-1 text-xs leading-6 text-slate-400">
              {PROFILE.university} · {PROFILE.faculty}
            </p>

            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Me contacter
              <FiArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] leading-5 text-slate-400">
            © {currentYear} {PROFILE.name} — Tous droits réservés.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="text-[11px] text-slate-400">
              Conçu avec React, Vite et Tailwind CSS.
            </p>
            <a
              href="#accueil"
              className="group inline-flex items-center gap-1.5 text-[11px] text-slate-400 transition-colors hover:text-cyan-300"
            >
              Retour en haut
              <FiArrowUp
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
