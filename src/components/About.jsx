import {
  FiBookOpen,
  FiCpu,
  FiMapPin,
  FiTarget,
  FiTrendingUp,
} from 'react-icons/fi'
import { PROFILE } from '../data/profile'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

const PILLAR_ICONS = {
  graduation: FiBookOpen,
  math: FiTrendingUp,
  ai: FiCpu,
}

export default function About() {
  const { about, university, faculty } = PROFILE

  return (
    <section
      id="apropos"
      aria-labelledby="about-title"
      className="section-spacing relative scroll-mt-24"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <SectionTitle
              index="01"
              eyebrow="À propos"
              title="À propos de moi"
              titleId="about-title"
            />

            <div className="mt-8 space-y-5 text-sm leading-8 text-slate-400 sm:text-base">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.05}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 rounded-2xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/[0.06] via-white/[0.02] to-violet-500/[0.04] p-6">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
                    <FiTarget aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <p className="text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
                    {about.objective}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4">
            {about.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.icon]

              return (
                <Reveal key={pillar.id} delay={0.08 + index * 0.08}>
                  <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition duration-300 hover:border-cyan-400/25 hover:bg-white/[0.04] sm:p-6">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300 transition-colors duration-300 group-hover:border-cyan-300/35 group-hover:text-cyan-200">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-400">
                            {pillar.label}
                          </p>
                          <span className="font-mono text-[10px] text-slate-400">
                            0{index + 1}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}

            <Reveal delay={0.32}>
              <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-sm text-slate-400">
                <FiMapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-cyan-300/80"
                />
                <span>
                  {university} · {faculty}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
