const cx = (...c) => c.filter(Boolean).join(' ')

export default function Input({
  label,
  value,
  onChange,
  placeholder = '',
  size = 'md',
  leading,
  trailing,
  className = '',
  ...rest
}) {
  const sizes = {
    sm: 'text-sm h-9 px-2',
    md: 'text-sm h-10 px-3',
    lg: 'text-base h-12 px-4'
  }

  return (
    <label className={cx('flex flex-col gap-1', className)}>
      {label && <span className='text-sm text-gray-700'>{label}</span>}

      <div className='flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-2'>
        {leading && <div>{leading}</div>}

        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={cx('flex-1 bg-transparent focus:outline-none', sizes[size])}
          {...rest}
        />

        {trailing && <div>{trailing}</div>}
      </div>
    </label>
  )
}
