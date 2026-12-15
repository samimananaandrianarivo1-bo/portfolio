import { FiArrowUpRight, FiExternalLink, FiGithub, FiLayers } from 'react-icons/fi'
import { PROJECTS } from '../data/projects'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

const ARCHITECTURE_STACK = [
  'Interface — React',
  'Services — Spring Boot / Java',
  'Persistance — MySQL · JPA / Hibernate',
  'Échanges — REST API',
]

function TechTag({ children }) {
  return (
    <li>
      <span className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] leading-5 text-slate-400">
        {children}
      </span>
    </li>
  )
}

function ProjectLink({ href, label, icon: Icon, primary = false }) {
  const isPlaceholder = !href || href === '#'

  return (
    <a
      href={isPlaceholder ? '#projets' : href}
      onClick={isPlaceholder ? (event) => event.preventDefault() : undefined}
      aria-disabled={isPlaceholder || undefined}
      title={
        isPlaceholder
          ? `${label} — lien à renseigner`
          : `${label} — ${label === 'GitHub' ? 'ouvrir le dépôt' : 'ouvrir la démo'}`
      }
      {...(!isPlaceholder
        ? { target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      className={
        primary
          ? 'group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-ink transition duration-300 hover:bg-cyan-300'
          : 'group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition duration-300 hover:border-cyan-400/30 hover:bg-white/[0.06] hover:text-white'
      }
    >
      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
      {label}
    </a>
  )
}

function FeaturedProject({ project }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition duration-300 hover:border-cyan-400/25">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent"
      />

      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="p-7 sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-200">
              {project.category}
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              {project.index}
            </span>
          </div>

          <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            {project.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((technology) => (
              <TechTag key={technology}>{technology}</TechTag>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ProjectLink
              href={project.links.github}
              label="GitHub"
              icon={FiGithub}
              primary
            />
            <ProjectLink
              href={project.links.demo}
              label="Démo"
              icon={FiExternalLink}
            />
          </div>

          {project.linksArePlaceholders ? (
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              Démo à renseigner
            </p>
          ) : null}
        </div>

        <div className="relative border-t border-white/[0.08] bg-gradient-to-br from-cyan-400/[0.06] via-transparent to-violet-500/[0.05] p-7 sm:p-9 lg:border-l lg:border-t-0">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
              <FiLayers aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-300/80">
                Architecture
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                Vue d'ensemble
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-400">
            {project.architecture}
          </p>

          <div className="mt-7 space-y-2.5">
            {ARCHITECTURE_STACK.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-slate-950/30 px-3.5 py-2.5"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/70"
                />
                <span className="font-mono text-[10px] text-slate-400">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
            Deux backends selon les besoins
          </p>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.04]">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-400/[0.06] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
            {project.category}
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            {project.index}
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-white">
          {project.title}
        </h3>
        <p className="mt-1 text-xs text-slate-400">{project.subtitle}</p>

        <p className="mt-4 text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((technology) => (
            <TechTag key={technology}>{technology}</TechTag>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <a
            href="#contact"
            className="group/link inline-flex items-center gap-2 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
          >
            Discuter du projet
            <FiArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  const [featuredProject, ...otherProjects] = PROJECTS

  return (
    <section
      id="projets"
      aria-labelledby="projects-title"
      className="section-spacing relative scroll-mt-24"
    >
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle
            index="03"
            eyebrow="Projets"
            title="Projets sélectionnés"
            titleId="projects-title"
            description="Des applications concrètes à l'intersection de la modélisation, de la data et du développement logiciel."
          />

          <Reveal delay={0.1}>
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                {String(PROJECTS.length).padStart(2, '0')} projets
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-white/10" />
            </div>
          </Reveal>
        </div>

        <div className="mt-11">
          <Reveal>
            <FeaturedProject project={featuredProject} />
          </Reveal>

          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 text-xs leading-6 text-slate-400">
            Les projets sans dépôt public renvoient vers la section contact.
            Aucun lien externe n'est inventé.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
