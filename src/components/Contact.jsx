import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
} from 'react-icons/fi'
import { PROFILE } from '../data/profile'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

const CONTACT_ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
}

const CONTACT_METHODS = [
  PROFILE.email,
  ...PROFILE.socials.filter((social) => social.id !== 'email'),
]

function ContactMethod({ method }) {
  const Icon = CONTACT_ICONS[method.icon]
  const isExternal =
    method.href.startsWith('http') && method.id !== 'email'

  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
        <Icon aria-hidden="true" className="h-4 w-4" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
          {method.label}
        </span>
        <span className="mt-1 block truncate text-sm text-slate-300">
          {method.value}
        </span>
      </span>

      {method.placeholder ? (
        <span className="shrink-0 rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-amber-300/90">
          À renseigner
        </span>
      ) : (
        <FiArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  )

  if (method.placeholder) {
    return (
      <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
        {content}
      </div>
    )
  }

  return (
    <a
      href={method.href}
      {...(isExternal
        ? { target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition duration-300 hover:border-cyan-400/25 hover:bg-white/[0.04]"
    >
      {content}
    </a>
  )
}

export default function Contact() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onTouched' })

  const onSubmit = (values) => {
    const subject = encodeURIComponent(`Contact portfolio — ${values.name}`)
    const body = encodeURIComponent(
      `${values.message}\n\n—\n${values.name}\n${values.email}`,
    )

    window.location.assign(
      `mailto:${PROFILE.email.value}?subject=${subject}&body=${body}`,
    )
    setSent(true)
    reset()
  }

  const fieldClass = (hasError) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-400 transition focus:bg-white/[0.05] focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400/50 focus:border-rose-400/70 focus:ring-rose-400/10'
        : 'border-white/10 focus:border-cyan-400/60 focus:ring-cyan-400/15'
    }`

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-spacing relative scroll-mt-24"
    >
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-6 lg:p-9">
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 h-80 w-80 translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan-500/[0.07] blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/3 rounded-full bg-violet-500/[0.05] blur-3xl pointer-events-none"
          />

          <div className="relative">
            <SectionTitle
              index="06"
              eyebrow="Contact"
              title="Travaillons ensemble"
              titleId="contact-title"
              description="Vous avez un projet, une opportunité ou une idée autour des mathématiques, de la data, de l'intelligence artificielle ou du développement logiciel ? N'hésitez pas à me contacter."
            />

            <div className="mt-11 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">
                  Coordonnées
                </p>

                <ul className="mt-4 space-y-2.5">
                  {CONTACT_METHODS.map((method) => (
                    <li key={method.id}>
                      <ContactMethod method={method} />
                    </li>
                  ))}
                </ul>

                <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-slate-400">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/70"
                  />
                  Les coordonnées marquées « À renseigner » sont des
                  placeholders à remplacer.
                </p>
              </div>

              <Reveal delay={0.1}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="rounded-2xl border border-white/[0.08] bg-slate-950/40 p-4 sm:p-6"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium text-slate-300"
                      >
                        Nom
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Votre nom"
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className={fieldClass(Boolean(errors.name))}
                        {...register('name', {
                          required: 'Votre nom est requis.',
                          minLength: {
                            value: 2,
                            message: 'Le nom doit contenir au moins 2 caractères.',
                          },
                        })}
                      />
                      {errors.name ? (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.name.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium text-slate-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        placeholder="vous@exemple.com"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className={fieldClass(Boolean(errors.email))}
                        {...register('email', {
                          required: 'Votre adresse email est requise.',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Veuillez saisir une adresse email valide.',
                          },
                        })}
                      />
                      {errors.email ? (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-medium text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows="5"
                        placeholder="Décrivez votre projet, votre opportunité ou votre idée..."
                        aria-invalid={errors.message ? 'true' : 'false'}
                        aria-describedby={
                          errors.message ? 'contact-message-error' : undefined
                        }
                        className={`${fieldClass(Boolean(errors.message))} resize-none`}
                        {...register('message', {
                          required: 'Votre message est requis.',
                          minLength: {
                            value: 10,
                            message:
                              'Le message doit contenir au moins 10 caractères.',
                          },
                        })}
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 text-xs text-rose-300"
                        >
                          {errors.message.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] leading-5 text-slate-400">
                      Sans backend · aucune donnée n'est stockée
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-ink transition duration-300 hover:bg-cyan-300"
                    >
                      Envoyer le message
                      <FiSend
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>

                  {sent ? (
                    <p
                      role="status"
                      className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-3 text-xs leading-5 text-emerald-200"
                    >
                      <FiCheckCircle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                      Votre client mail devrait s'ouvrir avec le message
                      prérempli.
                    </p>
                  ) : null}

                  <p className="mt-4 text-[11px] leading-5 text-slate-400">
                    Formulaire sans backend : l'envoi ouvre votre client de
                    messagerie.
                    {PROFILE.email.placeholder
                      ? " L'adresse de destination est un placeholder à remplacer."
                      : ''}
                  </p>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
