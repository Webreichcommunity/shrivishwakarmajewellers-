import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { business, navigation } from '../../data.js'
import Button from '../ui/Button.jsx'

export default function Header({ path }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', menuOpen)
    return () => document.body.classList.remove('overflow-hidden')
  }, [menuOpen])

  const active = (href) =>
    href === '/' ? path === '/' : path.startsWith(href.replace(/\/$/, ''))

  return (
    <header
      className={`relative flex h-16 items-center justify-between border-b px-4 text-white transition-all duration-300 sm:px-7 lg:px-[5vw] ${
        scrolled
          ? 'border-[#d6a84a]/55 bg-[#441e0b]/80 shadow-lg shadow-black/10 backdrop-blur-2xl'
          : 'border-transparent bg-[#441e0b]'
      }`}
    >
      <a
        className="flex min-w-0 items-center gap-2.5 no-underline"
        href="/"
        aria-label={`${business.name} home`}
      >
        <img className="size-11 shrink-0 object-contain" src="/logo.png" alt="" />
        <span className="grid min-w-0 gap-0.5 leading-none">
          <strong className="whitespace-nowrap font-serif text-[15px] font-normal tracking-[-0.02em] text-white sm:text-lg">
            Shri Vishwakarma
          </strong>
          <small className="whitespace-nowrap text-[8px] font-medium uppercase tracking-[0.19em] text-[#e6d3ce] sm:text-[9px]">
            Jewellers · Akola
          </small>
        </span>
      </a>

      <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
        {navigation.map((item) => (
          <a
            className={`relative py-5 text-[11px] font-medium uppercase tracking-[0.1em] no-underline transition after:absolute after:inset-x-0 after:bottom-3.5 after:h-px after:bg-[#d6a84a] after:transition-transform ${
              active(item.href)
                ? 'text-[#d6a84a] after:scale-x-100'
                : 'text-white/75 after:scale-x-0 hover:text-white hover:after:scale-x-100'
            }`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="hidden rounded-full border border-[#d6a84a]/70 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.1em] text-white no-underline transition hover:bg-[#d6a84a] hover:text-[#441e0b] sm:block"
        href="/contact/"
      >
        Contact
      </a>

      <button
        className="relative z-[70] grid size-10 shrink-0 place-content-center gap-1.5 rounded-full border border-[#d6a84a]/50 bg-white/5 text-white backdrop-blur-lg lg:hidden"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {[0, 1, 2].map((line) => (
          <span
            className={`block h-px w-5 bg-current transition ${
              menuOpen && line === 0 ? 'translate-y-[7px] rotate-45' : ''
            } ${menuOpen && line === 1 ? 'opacity-0' : ''} ${
              menuOpen && line === 2 ? '-translate-y-[7px] -rotate-45' : ''
            }`}
            key={line}
          />
        ))}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-3 z-[60] flex max-h-[calc(100svh-1.5rem)] flex-col overflow-y-auto rounded-3xl border border-[#d6a84a]/35 bg-[#2c1308]/90 px-5 pb-6 pt-20 text-white shadow-2xl shadow-black/50 backdrop-blur-2xl sm:inset-5 sm:px-8"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#d6a84a]">
              Explore the showroom
            </p>
            <nav className="grid" aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <motion.a
                  className="flex items-center gap-4 border-b border-white/10 py-3 font-serif text-2xl font-normal no-underline sm:text-3xl"
                  href={item.href}
                  key={item.label}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <span className="font-sans text-[9px] font-normal text-[#d6a84a]">
                    0{index + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <Button className="min-w-0" href="/contact/" variant="light">
                Contact
              </Button>
              <Button
                className="min-w-0"
                href={`https://wa.me/${business.rawPhone}`}
                variant="outline"
              >
                WhatsApp
              </Button>
            </div>
            <p className="mt-auto pt-6 text-[10px] leading-5 text-white/45">
              {business.address}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
