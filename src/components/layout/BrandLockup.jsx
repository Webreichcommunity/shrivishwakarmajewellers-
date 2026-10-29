import { business } from '../../data.js'

export default function BrandLockup({
  className = '',
  logoClassName = '',
  nameClassName = '',
  taglineClassName = '',
  light = true,
}) {
  return (
    <span className={`flex min-w-0 items-center gap-1.5 sm:gap-3 ${className}`}>
      <img
        className={`size-8 shrink-0 object-contain sm:size-[3.25rem] ${logoClassName}`}
        src="/logo.png"
        alt=""
      />
      <span className="grid min-w-0 gap-1 leading-none">
        <strong
          className={`brand-gradient whitespace-nowrap font-serif text-[16px] font-bold leading-none tracking-[-0.06em] min-[360px]:text-[18px] sm:text-[23px] sm:tracking-[-0.045em] ${nameClassName}`}
        >
          {business.name}
        </strong>
        <small
          className={`whitespace-nowrap text-[7px] font-semibold uppercase leading-none tracking-[0.19em] sm:text-[8px] ${
            light ? 'text-white' : 'text-[#5f4639]'
          } ${taglineClassName}`}
        >
          Quality. Trust. Tradition.
        </small>
      </span>
    </span>
  )
}
