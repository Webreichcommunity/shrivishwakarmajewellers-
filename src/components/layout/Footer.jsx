import { business, navigation } from '../../data.js'
import BrandLockup from './BrandLockup.jsx'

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
      <path d="M14 8h3V4.5c-.7-.1-1.8-.2-3.1-.2-3.1 0-5.2 1.9-5.2 5.4V13H5.5v4H8.7v7H13v-7h3.4l.6-4H13V10c0-1.2.3-2 1-2Z" fill="currentColor" stroke="none" />
    ),
    whatsapp: (
      <path d="M20.5 3.6A10.1 10.1 0 0 0 4.6 15.8L3.2 21l5.3-1.4a10.1 10.1 0 0 0 12-16Zm-8.4 14.7a8.3 8.3 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.3 8.3 0 1 1 7 3.9Zm4.6-6.2c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.2l-.8 1c-.1.2-.3.2-.6.1a6.7 6.7 0 0 1-3.4-3c-.2-.3 0-.5.1-.6l.5-.6.2-.5v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z" fill="currentColor" stroke="none" />
    ),
  }

  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {paths[type]}
    </svg>
  )
}

const footerLinks = [...navigation, { label: 'Contact', href: '/contact/' }]

export default function Footer() {
  const socials = [
    ['whatsapp', `https://wa.me/${business.goldRawPhone}`, 'WhatsApp the Gold team'],
    ['instagram', business.instagram, 'Instagram'],
    ['facebook', business.facebook, 'Facebook'],
  ]

  return (
    <footer className="relative overflow-hidden border-t border-[#d6a84a]/45 bg-[#160a07] text-[#fff4e9]" id="footer">
      <div className="pointer-events-none absolute -right-32 -top-40 size-96 rounded-full bg-[#d6a84a]/[0.055] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#efc96f] to-transparent" />

      <div className="relative grid gap-x-10 gap-y-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_.65fr_1fr_.6fr] lg:px-[5vw] lg:py-16">
        <section className="md:col-span-2 lg:col-span-1" aria-labelledby="footer-brand-title">
          <a className="inline-flex no-underline" href="/" aria-label={`${business.name} home`}>
            <BrandLockup
              logoClassName="size-14 sm:size-16"
              nameClassName="text-xl sm:text-2xl"
              taglineClassName="text-[8px] sm:text-[9px]"
            />
          </a>
          <h2 className="sr-only" id="footer-brand-title">{business.name}</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-[#f4ded0]/70">
            Gold, diamond, silver, platinum and heirloom-inspired jewellery, brought together
            with thoughtful guidance and a family promise of trust.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {socials.map(([type, href, label], index) => (
              <a
                className={`grid size-10 place-items-center rounded-full border text-white no-underline transition duration-300 hover:-translate-y-0.5 hover:border-[#d6a84a] hover:bg-[#d6a84a] hover:text-[#160a07] ${
                  index === 0 ? 'border-[#bd6749]/80 bg-[#a54e37]' : 'border-white/15 bg-white/[0.06]'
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

        <nav aria-labelledby="footer-explore-title">
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d6a84a]" id="footer-explore-title">
            Explore
          </h2>
          <div className="grid gap-3">
            {footerLinks.map((item) => (
              <a className="w-fit text-sm text-[#f4ded0]/75 no-underline transition hover:translate-x-1 hover:text-[#efc96f]" href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <section aria-labelledby="footer-contact-title">
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d6a84a]" id="footer-contact-title">
            Contact
          </h2>
          <div className="grid max-w-md gap-3 text-sm leading-6 text-[#f4ded0]/75">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#d6a84a]">Gold</span>
              <a className="w-fit text-inherit no-underline transition hover:text-[#efc96f]" href={`tel:+${business.goldRawPhone}`}>
                {business.goldPhone}
              </a>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#d6a84a]">Silver</span>
              <a className="w-fit text-inherit no-underline transition hover:text-[#efc96f]" href={`tel:+${business.silverRawPhone}`}>
                {business.silverPhone}
              </a>
            </div>
            <a className="break-words text-inherit no-underline transition hover:text-[#efc96f]" href={`mailto:${business.email}`}>
              {business.email}
            </a>
            <a className="text-inherit no-underline transition hover:text-[#efc96f]" href={business.maps} target="_blank" rel="noreferrer">
              {business.address}
            </a>
            <p>{business.hours}</p>
          </div>
        </section>

        <section aria-labelledby="footer-promise-title">
          <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d6a84a]" id="footer-promise-title">
            Our promise
          </h2>
          <p className="max-w-xs font-serif text-lg leading-7 text-[#f4ded0]/80">
            Quality.<br />Trust.<br />Tradition.
          </p>
        </section>
      </div>

      <div className="relative grid items-center gap-4 border-t border-[#d6a84a]/20 bg-black/20 px-5 py-5 text-[#f4ded0]/60 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-[5vw]">
        <p className="text-center text-[11px] leading-5 sm:text-left">
          © 2026 {business.name}. All rights reserved. <span className="whitespace-nowrap text-white/35">GSTIN 27ADBFS5406Q1ZM</span>
        </p>

        <a
          className="group mx-auto flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/65 no-underline transition hover:text-white lg:mx-0"
          href="https://www.webreich.in"
          target="_blank"
          rel="noreferrer"
        >
          <span>Designed &amp; developed by</span>
          <img
            className="h-7 w-auto max-w-[100px] object-contain opacity-85 transition group-hover:opacity-100"
            src="https://www.webreich.in/logo.png"
            alt="WebReich"
            loading="lazy"
          />
        </a>
      </div>
    </footer>
  )
}
