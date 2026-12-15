import { FiBookOpen, FiMapPin } from 'react-icons/fi'
import { EDUCATION } from '../data/education'
import { PROFILE } from '../data/profile'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

export default function Education() {
  return (
    <section
      id="formation"
      aria-labelledby="education-title"
      className="section-spacing relative scroll-mt-24"
    >
      <div className="section-shell grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            index="04"
            eyebrow="Formation"
            title="Parcours académique"
            titleId="education-title"
            description="Deux étapes d'un même parcours à l'intersection des mathématiques, de l'informatique et des sciences sociales."
          />

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                  <FiMapPin aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                    Établissement
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {PROFILE.university}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-slate-400">
                    {PROFILE.faculty} · {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

        </div>

        <ol className="relative space-y-5">
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[17px] top-4 w-px bg-gradient-to-b from-cyan-400/40 via-white/10 to-transparent"
          />

          {EDUCATION.map((item, index) => (
            <li key={item.id} className="relative pl-12">
              <span
                className={`absolute left-0 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border bg-ink ${
                  item.current
                    ? 'border-cyan-400/35 text-cyan-300 shadow-[0_0_24px_-6px_rgba(34,211,238,0.5)]'
                    : 'border-white/10 text-slate-400'
                }`}
              >
                <FiBookOpen aria-hidden="true" className="h-4 w-4" />
              </span>

              <Reveal delay={index * 0.08}>
                <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:border-cyan-400/25 hover:bg-white/[0.04] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-200">
                      {item.level}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] ${
                        item.current
                          ? 'border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300'
                          : 'border-white/10 bg-white/[0.03] text-slate-400'
                      }`}
                    >
                      {item.current ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                        />
                      ) : null}
                      {item.status}
                    </span>
                    {item.period ? (
                      <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
                        {item.period}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                    {item.degree}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {item.institution}
                    <span className="text-slate-400"> · </span>
                    {item.faculty}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.focus.map((focus) => (
                      <li key={focus}>
                        <span className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] leading-5 text-slate-400">
                          {focus}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
