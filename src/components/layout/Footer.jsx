import { business, navigation } from '../../data.js'

function SocialIcon({ type }) {
  const paths = {
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: (
      <path
        d="M14 8h3V4.5c-.7-.1-1.8-.2-3.1-.2-3.1 0-5.2 1.9-5.2 5.4V13H5.5v4H8.7v7H13v-7h3.4l.6-4H13V10c0-1.2.3-2 1-2Z"
        fill="currentColor"
        stroke="none"
      />
    ),
    whatsapp: (
      <path
        d="M20.5 3.6A10.1 10.1 0 0 0 4.6 15.8L3.2 21l5.3-1.4a10.1 10.1 0 0 0 12-16Zm-8.4 14.7a8.3 8.3 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.3 8.3 0 1 1 7 3.9Zm4.6-6.2c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.2l-.8 1c-.1.2-.3.2-.6.1a6.7 6.7 0 0 1-3.4-3c-.2-.3 0-.5.1-.6l.5-.6.2-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z"
        fill="currentColor"
        stroke="none"
      />
    ),
  }

  return (
    <svg
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  )
}

const footerLinks = [
  ...navigation,
  { label: 'Contact', href: '/contact/' },
]

export default function Footer() {
  const socials = [
    ['whatsapp', `https://wa.me/${business.rawPhone}`, 'WhatsApp'],
    ['instagram', business.instagram, 'Instagram'],
    ['facebook', business.facebook, 'Facebook'],
  ]

  return (
    <footer
      className="relative overflow-hidden border-t-2 border-[#d6a84a]/55 bg-[#160a07] text-[#fff4e9]"
      id="footer"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-px w-80 bg-gradient-to-r from-transparent via-[#f0ca78] to-transparent" />
      <div className="pointer-events-none absolute -right-32 -top-40 size-96 rounded-full bg-[#d6a84a]/[0.055] blur-3xl" />

      <div className="relative grid gap-x-8 gap-y-12 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_.65fr_1.2fr_.65fr] lg:gap-[4vw] lg:px-[4.5vw] lg:py-20 xl:px-[5.5vw]">
        <section className="md:col-span-2 lg:col-span-1" aria-labelledby="footer-brand-title">
          <a
            className="inline-flex items-center gap-4 text-inherit no-underline"
            href="/"
            aria-label={`${business.name} home`}
          >
            <span className="grid size-16 shrink-0 place-items-center rounded-sm border border-[#d6a84a]/45 bg-[#2c1308] shadow-lg shadow-black/30 sm:size-[4.6rem]">
              <img className="size-[88%] object-contain" src="/logo.png" alt="" />
            </span>
            <span className="min-w-0">
              <span className="block text-[9px] font-medium uppercase tracking-[0.3em] text-[#d6a84a] sm:text-[10px]">
                Fine jewellery · Since {business.founded}
              </span>
              <strong
                className="mt-2 block max-w-md font-serif text-2xl font-normal leading-[1.05] tracking-[-0.035em] sm:text-[2rem]"
                id="footer-brand-title"
              >
                Shri Vishwakarma Jewellers
              </strong>
            </span>
          </a>
          <p className="mt-6 max-w-[34rem] font-serif text-lg leading-8 text-[#f4ded0]/78 sm:text-xl sm:leading-9 lg:max-w-[31rem]">
            Gold, diamond, silver and heirloom-inspired jewellery, brought together
            with thoughtful guidance and a family promise of trust.
          </p>
        </section>

        <nav aria-labelledby="footer-explore-title">
          <h2
            className="mb-6 font-serif text-3xl font-normal tracking-[-0.04em] text-[#fff4e9] sm:text-4xl"
            id="footer-explore-title"
          >
            Explore
          </h2>
          <div className="grid gap-3.5">
            {footerLinks.map((item) => (
              <a
                className="group flex w-fit items-center gap-2 font-serif text-base text-[#f4ded0]/80 no-underline transition hover:translate-x-1 hover:text-[#d6a84a] sm:text-lg"
                href={item.href}
                key={item.label}
              >
                <span className="h-px w-0 bg-[#d6a84a] transition-all group-hover:w-4" aria-hidden="true" />
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <section aria-labelledby="footer-contact-title">
          <h2
            className="mb-6 font-serif text-3xl font-normal tracking-[-0.04em] text-[#fff4e9] sm:text-4xl"
            id="footer-contact-title"
          >
            Contact
          </h2>
          <div className="grid max-w-md gap-3.5 font-serif text-base leading-7 text-[#f4ded0]/80 sm:text-lg sm:leading-8">
            <a
              className="w-fit text-inherit no-underline transition hover:text-[#d6a84a]"
              href={`tel:+${business.rawPhone}`}
            >
              {business.phone}
            </a>
            <a
              className="break-words text-inherit no-underline transition hover:text-[#d6a84a]"
              href={`mailto:${business.email}`}
            >
              {business.email}
            </a>
            <a
              className="text-inherit no-underline transition hover:text-[#d6a84a]"
              href={business.maps}
              target="_blank"
              rel="noreferrer"
            >
              {business.address}
            </a>
            <p>{business.hours}</p>
          </div>
        </section>

        <section aria-labelledby="footer-follow-title">
          <h2
            className="mb-6 font-serif text-3xl font-normal tracking-[-0.04em] text-[#fff4e9] sm:text-4xl"
            id="footer-follow-title"
          >
            Follow
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            {socials.map(([type, href, label], index) => (
              <a
                className={`grid size-14 place-items-center rounded-full border text-[#fff4e9] no-underline shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#d6a84a] hover:bg-[#d6a84a] hover:text-[#160a07] ${
                  index === 0
                    ? 'border-[#bd6749]/80 bg-[#a54e37]'
                    : 'border-white/10 bg-white/[0.09]'
                }`}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                key={type}
              >
                <SocialIcon type={type} />
              </a>
            ))}
          </div>
        </section>
      </div>

      <div className="relative grid items-center gap-5 border-t border-[#d6a84a]/25 bg-black/20 px-5 py-6 text-[#f4ded0]/70 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-[4.5vw] xl:px-[5.5vw]">
        <p className="text-center font-serif text-sm leading-6 sm:text-base lg:text-left">
          © 2026 {business.name}. All rights reserved.
          <span className="mt-1 block whitespace-nowrap text-[9px] uppercase tracking-[0.1em] text-[#f4ded0]/40 sm:text-[10px]">
            GSTIN 27ADBFS5406Q1ZM
          </span>
        </p>

        <a
          className="group mx-auto grid h-9 w-16 place-items-center no-underline"
          href="https://webreich.in"
          target="_blank"
          rel="noreferrer"
          aria-label="WebReich"
        >
          <span className="relative grid size-8 place-items-center font-serif text-2xl font-semibold text-[#d6a84a] transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-[#d6a84a]/45 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#d6a84a]/45 group-hover:scale-110">
            W
          </span>
        </a>

        <a
          className="text-center text-[10px] font-medium uppercase tracking-[0.19em] text-[#fff4e9]/75 no-underline transition hover:text-[#d6a84a] lg:text-right"
          href="https://webreich.in"
          target="_blank"
          rel="noreferrer"
        >
          Designed and developed by <strong className="text-[#d6a84a]">WebReich</strong>
        </a>
      </div>
    </footer>
  )
}
