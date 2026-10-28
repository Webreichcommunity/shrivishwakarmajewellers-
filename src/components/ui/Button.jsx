const variants = {
  primary:
    'border-[#441e0b] bg-[#441e0b] text-white [&>span:last-child]:bg-[#e6d3ce] [&>span:last-child]:text-[#441e0b]',
  light:
    'border-[#f8f3ef] bg-[#f8f3ef] text-[#441e0b] [&>span:last-child]:bg-[#441e0b] [&>span:last-child]:text-white',
  outline:
    'border-white/40 text-white [&>span:last-child]:bg-white [&>span:last-child]:text-[#441e0b]',
  darkOutline:
    'border-[#441e0b]/30 text-[#441e0b] [&>span:last-child]:bg-[#441e0b] [&>span:last-child]:text-white',
}

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}) {
  const external = href.startsWith('http')

  return (
    <a
      className={`inline-flex min-h-11 min-w-[170px] items-center justify-between gap-6 rounded-sm border px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.1em] transition duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span>{children}</span>
      <span
        className="grid size-6 place-items-center rounded-full text-xs"
        aria-hidden="true"
      >
        →
      </span>
    </a>
  )
}
