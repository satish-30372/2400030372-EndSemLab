const cx = (...c) => c.filter(Boolean).join(' ')

export default function Button({
  children,
  variant = 'solid',
  color = 'blue',
  size = 'md',
  rounded = true,
  onClick,
  className = '',
  ...rest
}) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm font-medium',
    lg: 'px-6 py-3 text-base font-semibold'
  }

  const base = 'inline-flex items-center justify-center gap-2 transition-all'
  const radius = rounded ? 'rounded-lg' : 'rounded-none'

  const variants = {
    solid: `bg-${color}-600 text-white hover:bg-${color}-700`,
    outline: `border border-${color}-600 text-${color}-600`,
    ghost: `text-${color}-600 hover:bg-${color}-50`
  }

  return (
    <button
      onClick={onClick}
      className={cx(base, sizes[size], radius, variants[variant], className)}
      {...rest}
    >
      {children}
    </button>
  )
}
