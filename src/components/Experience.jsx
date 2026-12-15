import { FiAward, FiBookOpen, FiClock } from 'react-icons/fi'
import { EXPERIENCES } from '../data/experience'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

const EXPERIENCE_ICONS = {
  award: FiAward,
  book: FiBookOpen,
}

function CertificationPlaceholder() {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.01] p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-slate-400">
          <FiAward aria-hidden="true" className="h-5 w-5" />
        </span>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-semibold text-white">
              Certifications
            </h3>
            <span className="inline-flex rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-amber-300/90">
              À compléter
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
            Aucune certification officielle n'est renseignée pour le moment.
            Cet emplacement est prêt à accueillir les certificats dès qu'ils
            seront disponibles.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section
      id="experiences"
      aria-labelledby="experience-title"
      className="section-spacing relative scroll-mt-24"
    >
      <div className="section-shell grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle
            index="05"
            eyebrow="Expériences"
            title="Formations & apprentissages"
            titleId="experience-title"
            description="Un aperçu des formations suivies et des axes d'apprentissage qui complètent mon parcours académique."
          />

          <Reveal delay={0.1}>
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                Approche
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Relier les mathématiques, la data et le développement logiciel
                par la pratique, la formation et des projets concrets.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-5 font-mono text-[9px] uppercase leading-5 tracking-[0.16em] text-slate-400">
              Les périodes et certificats manquants sont signalés comme
              placeholders.
            </p>
          </Reveal>
        </div>

        <div className="space-y-4">
          {EXPERIENCES.map((experience, index) => {
            const Icon = EXPERIENCE_ICONS[experience.icon]

            return (
              <Reveal key={experience.id} delay={index * 0.08}>
                <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:border-cyan-400/25 hover:bg-white/[0.04] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-300/80">
                          {experience.type}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                          {experience.title}
                        </h3>
                      </div>
                    </div>

                    {experience.period ? (
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
                          experience.periodIsPlaceholder
                            ? 'border-amber-400/20 bg-amber-400/[0.05] text-amber-300/90'
                            : 'border-white/10 bg-white/[0.03] text-slate-400'
                        }`}
                      >
                        <FiClock aria-hidden="true" className="h-3 w-3" />
                        {experience.period}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 text-sm font-medium text-slate-300">
                    {experience.organization}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {experience.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {experience.tags.map((tag) => (
                      <li key={tag}>
                        <span className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] leading-5 text-slate-400">
                          {tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}

          <Reveal delay={0.18}>
            <CertificationPlaceholder />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
