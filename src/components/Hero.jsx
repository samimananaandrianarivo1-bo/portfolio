import { FiArrowRight, FiMail } from 'react-icons/fi'
import { PROFILE } from '../data/profile'
import Reveal from './Reveal'
import SocialLinks from './SocialLinks'

function PortraitCard() {
  return (
    <div className="relative mx-auto w-full max-w-[25rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-cyan-400/15 via-transparent to-violet-500/15 blur-3xl"
      />

      <div className="relative">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-2.5 shadow-2xl shadow-cyan-950/40 backdrop-blur-sm">
          <div className="relative aspect-square overflow-hidden rounded-[1.55rem] border border-white/[0.06] bg-gradient-to-b from-white/[0.05] via-slate-950/40 to-slate-950">
            <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(circle_at_50%_35%,black,transparent_75%)]" />
            <div className="absolute left-1/2 top-[28%] h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

            {PROFILE.photo ? (
              <img
                src={PROFILE.photo}
                alt={`Portrait de ${PROFILE.name}`}
                loading="eager"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative flex h-full flex-col items-center justify-center px-8 text-center">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/[0.05] font-display text-4xl font-semibold text-cyan-200 shadow-[0_0_60px_-15px_rgba(34,211,238,0.4)]">
                  {PROFILE.initials}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
                  />
                </div>
                <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300/80">
                  Portrait
                </p>
                <p className="mt-2 max-w-[15rem] text-sm leading-6 text-slate-400">
                  Emplacement réservé à votre photo professionnelle.
                </p>
              </div>
            )}

            <span
              aria-hidden="true"
              className="absolute left-5 top-5 h-5 w-5 border-l border-t border-cyan-300/30"
            />
            <span
              aria-hidden="true"
              className="absolute right-5 top-5 h-5 w-5 border-r border-t border-cyan-300/30"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-5 left-5 h-5 w-5 border-b border-l border-cyan-300/30"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-5 right-5 h-5 w-5 border-b border-r border-cyan-300/30"
            />
          </div>

          <div className="flex items-center justify-between px-3 py-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
              Portrait
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-cyan-400"
              />
              Portfolio
            </span>
          </div>
        </div>

        <div className="animate-float-slow absolute -left-5 top-24 hidden rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-xl backdrop-blur-md sm:block">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
            Formation
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-white">
            M1 MISS
          </p>
        </div>

        <div className="animate-float-slower absolute -right-4 bottom-28 hidden rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 shadow-xl backdrop-blur-md sm:block">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300/80">
            Focus
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-white">
            IA & ML
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="accueil"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32 lg:pt-36"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <div className="absolute left-1/2 top-0 h-[38rem] w-[54rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[22rem] w-[22rem] rounded-full bg-violet-500/[0.05] blur-[100px]" />
      </div>

      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400 sm:text-[10px]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>
              Étudiant M1 MISS · Faculté des Sciences
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(2rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white"
            >
              <span className="block">ANDRIANARIVO</span>
              <span className="text-gradient mt-1 block pb-1">
                Samimanana Aimé
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 font-mono text-[10px] uppercase leading-5 tracking-[0.2em] text-cyan-300/90 sm:text-[11px]">
              {PROFILE.role}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              {PROFILE.intro}
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-7 max-w-2xl text-balance border-l-2 border-cyan-400/40 pl-5 text-lg leading-8 text-slate-200 sm:text-xl sm:leading-9">
              {PROFILE.headline}
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projets"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-ink shadow-[0_0_40px_-12px_rgba(34,211,238,0.55)] transition duration-300 hover:bg-cyan-300 hover:shadow-[0_0_50px_-12px_rgba(34,211,238,0.7)]"
              >
                Voir mes projets
                <FiArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-white transition duration-300 hover:border-cyan-400/35 hover:bg-white/[0.06]"
              >
                <FiMail
                  aria-hidden="true"
                  className="h-4 w-4 text-cyan-300"
                />
                Me contacter
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.38}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                Me retrouver
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-white/10" />
              <SocialLinks />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:pl-4">
          <PortraitCard />
        </Reveal>
      </div>
    </section>
  )
}
