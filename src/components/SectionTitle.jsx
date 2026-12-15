export default function SectionTitle({
  index,
  eyebrow,
  title,
  description,
  titleId,
  align = 'left',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
      >
        <span className="font-mono text-xs tracking-[0.3em] text-cyan-400/80">
          {index}
        </span>
        <span
          aria-hidden="true"
          className="h-px w-8 bg-gradient-to-r from-cyan-400/70 to-transparent"
        />
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-slate-400">
          {eyebrow}
        </span>
      </div>

      <h2
        id={titleId}
        className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
      >
        {title}
      </h2>

      {description ? (
        <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  )
}
