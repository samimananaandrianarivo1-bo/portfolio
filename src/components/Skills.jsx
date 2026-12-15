import { FiCode, FiCpu, FiLayers, FiTrendingUp } from 'react-icons/fi'
import { SKILL_CATEGORIES } from '../data/skills'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

const CATEGORY_ICONS = {
  math: FiTrendingUp,
  code: FiCode,
  cpu: FiCpu,
  layers: FiLayers,
}

export default function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="skills-title"
      className="section-spacing relative scroll-mt-24"
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle
            index="02"
            eyebrow="Compétences"
            title="Compétences & outils"
            titleId="skills-title"
            description="Un socle mathématique solide, complété par des outils de programmation, de data science et de développement logiciel."
          />

          <Reveal delay={0.1}>
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                04 pôles
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-white/10" />
            </div>
          </Reveal>
        </div>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon]

            return (
              <Reveal
                key={category.id}
                delay={index * 0.06}
                className="h-full"
              >
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.04]">
                  <div
                    aria-hidden="true"
                    className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-cyan-400/[0.07] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300 transition-colors duration-300 group-hover:border-cyan-300/35 group-hover:text-cyan-200">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200/90">
                    {category.title}
                  </h3>
                  <p className="mt-2 font-display text-lg font-semibold text-white">
                    {category.subtitle}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] leading-5 text-slate-400 transition-colors duration-300 group-hover:border-white/[0.12] group-hover:text-slate-300">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-xs leading-6 text-slate-400">
            Ces compétences reflètent mon parcours académique et mes projets.
            Aucun niveau chiffré n'est affiché.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
