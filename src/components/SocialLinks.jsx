import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { PROFILE } from '../data/profile'

const ICONS = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
}

export default function SocialLinks({ className = '', showLabels = false }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {PROFILE.socials.map((social) => {
        const Icon = ICONS[social.icon]
        const isPlaceholder = !social.href
        const isExternal =
          social.href.startsWith('http') && social.id !== 'email'

        return (
          <li key={social.id}>
            <a
              href={social.href || '#contact'}
              aria-label={
                isPlaceholder
                  ? `${social.label} — lien à renseigner`
                  : social.label
              }
              title={isPlaceholder ? `${social.label} (à renseigner)` : social.label}
              {...(isExternal
                ? { target: '_blank', rel: 'noreferrer noopener' }
                : {})}
              className={`flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/[0.08] hover:text-cyan-300 ${
                showLabels ? 'gap-2 px-4' : 'w-10'
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {showLabels ? (
                <span className="ml-2 text-sm">{social.label}</span>
              ) : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
