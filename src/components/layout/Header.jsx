import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { business, navigation } from '../../data.js'
import Button from '../ui/Button.jsx'
import BrandLockup from './BrandLockup.jsx'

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
      className={`relative flex h-[4.5rem] items-center justify-between border-b px-2 text-white transition-all duration-300 sm:h-20 sm:px-7 lg:px-[5vw] ${
        scrolled
          ? 'border-[#d6a84a]/55 bg-[#361708]/95 shadow-lg shadow-black/15 backdrop-blur-2xl'
          : 'border-transparent bg-[#441e0b]'
      }`}
    >
      <a className="min-w-0 no-underline" href="/" aria-label={`${business.name} home`}>
        <BrandLockup />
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
        className="hidden rounded-full border border-[#d6a84a]/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-white no-underline transition hover:bg-[#d6a84a] hover:text-[#441e0b] sm:block"
        href="/contact/"
      >
        Contact
      </a>

      <button
        className="relative z-[70] grid size-10 shrink-0 place-content-center gap-1.5 rounded-full border border-[#d6a84a]/55 bg-white/10 text-white shadow-lg shadow-black/10 backdrop-blur-lg lg:hidden"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {[0, 1, 2].map((line) => (
          <span className="block h-px w-5 bg-current" key={line} />
        ))}
      </button>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="fixed inset-0 z-[100] bg-[#160a07]/75 p-2.5 text-white backdrop-blur-md sm:p-5 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            >
              <motion.div
                className="relative flex h-full max-h-[calc(100svh-1.25rem)] flex-col overflow-y-auto rounded-[1.75rem] border border-[#d6a84a]/40 bg-[#2c1308] px-5 pb-6 pt-5 shadow-2xl shadow-black/60 sm:max-h-[calc(100svh-2.5rem)] sm:px-8"
                initial={{ scale: 0.96, y: -16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.97, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-5">
                  <BrandLockup
                    logoClassName="size-9 sm:size-11"
                    nameClassName="text-[16px] sm:text-xl"
                  />
                  <button
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-[#d6a84a]/50 bg-white/10"
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="relative block size-5 before:absolute before:left-0 before:top-1/2 before:h-px before:w-5 before:rotate-45 before:bg-current after:absolute after:left-0 after:top-1/2 after:h-px after:w-5 after:-rotate-45 after:bg-current" />
                  </button>
                </div>

                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6a84a]">
                  Explore
                </p>
                <nav className="grid" aria-label="Mobile navigation">
                  {navigation.map((item, index) => (
                    <motion.a
                      className={`flex items-center gap-3 border-b border-white/10 py-3 font-serif text-[1.2rem] font-normal leading-tight no-underline sm:text-[1.45rem] ${
                        active(item.href) ? 'text-[#efc96f]' : 'text-white'
                      }`}
                      href={item.href}
                      key={item.label}
                      onClick={() => setMenuOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <span className="font-sans text-[10px] font-normal text-[#d6a84a]">
                        0{index + 1}
                      </span>
                      {item.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Button className="min-w-0" href="/contact/" variant="light">
                    Contact
                  </Button>
                  <Button
                    className="min-w-0"
                    href={`https://wa.me/${business.goldRawPhone}`}
                    variant="outline"
                  >
                    Gold WhatsApp
                  </Button>
                </div>
                <p className="mt-auto pt-5 text-[11px] leading-5 text-white/55">
                  {business.address}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </header>
  )
}
