import { Link } from 'react-router-dom'

/**
 * Vahid düymə. `to` verilsə marşrut linki, `href` verilsə xarici link,
 * heç biri verilməsə adi <button> qaytarır.
 */

const VARIANTS = {
  gold: 'bg-gold text-on-gold border border-gold hover:bg-gold-soft btn-glow',
  navy: 'bg-navy text-on-navy border border-navy hover:bg-navy-light btn-glow-navy',
  outline:
    'border border-line-strong text-fg hover:border-gold hover:text-accent-text btn-glow bg-transparent',
  ghost: 'border border-transparent text-fg-muted hover:text-fg hover:border-line',
  light: 'bg-light text-light-fg border border-light hover:opacity-90 btn-glow',
}

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-sm',
}

export default function Button({
  children,
  to,
  href,
  variant = 'gold',
  size = 'md',
  className = '',
  icon: Icon,
  ...rest
}) {
  const classes = [
    'group/btn inline-flex items-center justify-center gap-2 rounded-soft font-semibold',
    'tracking-[0.08em] uppercase transition-colors',
    VARIANTS[variant] ?? VARIANTS.gold,
    SIZES[size] ?? SIZES.md,
    className,
  ].join(' ')

  const content = (
    <>
      {children}
      {Icon && (
        <Icon
          className="size-4 transition-transform group-hover/btn:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
