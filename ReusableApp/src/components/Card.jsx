const cx = (...c) => c.filter(Boolean).join(' ')

export default function Card({
  title,
  subtitle,
  children,
  variant = 'elevated',
  accentColor = 'indigo',
  className = ''
}) {
  const base = 'rounded-2xl p-6'
  const variants = {
    elevated: 'bg-white shadow-lg',
    flat: 'bg-gray-50 border border-gray-100',
    accent: `bg-gradient-to-br from-${accentColor}-50 to-white border border-${accentColor}-100`
  }

  return (
    <div className={cx(base, variants[variant], className)}>
      {(title || subtitle) && (
        <div className='mb-4'>
          {title && <h3 className='text-lg font-semibold'>{title}</h3>}
          {subtitle && <p className='text-sm text-gray-500'>{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  )
}
