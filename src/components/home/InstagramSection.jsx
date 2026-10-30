import { useEffect, useRef, useState } from 'react'
import { business, images } from '../../data.js'
import { instagramReels } from '../../instagramReels.js'
import { eyebrow } from '../../styles.js'
import Reveal from '../ui/Reveal.jsx'

const fallbackPosters = [
  images.heroDetail,
  images.hero,
  images.diamond,
  images.gold,
  images.gemstone,
]

function Icon({ name, className = 'size-5' }) {
  const paths = {
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.7" r=".8" fill="currentColor" stroke="none" />
      </>
    ),
    heart: <path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.3 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    comment: <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.3 9.3 0 0 1-3.8-.8L3 21l1.7-4.8A8.6 8.6 0 1 1 21 11.5Z" />,
    send: <path d="m22 2-7 20-4-9-9-4 20-7Zm-11 11L22 2" />,
  }

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function ReelVideo({ poster, reel, shouldPlay }) {
  const videoRef = useRef(null)

  const requestPlayback = () => {
    const video = videoRef.current
    if (!video || !shouldPlay) return
    video.muted = false
    video.play().catch(() => {})
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    video.muted = false
    if (shouldPlay) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }

    return () => video.pause()
  }, [shouldPlay])

  return (
    <article className="relative h-full w-full shrink-0 overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        src={reel.video}
        poster={poster}
        muted={false}
        autoPlay={shouldPlay}
        loop
        playsInline
        preload={shouldPlay ? 'auto' : 'metadata'}
        onCanPlay={requestPlayback}
        onLoadedData={requestPlayback}
        onClick={requestPlayback}
        aria-label={`${reel.title}. Tap to play with sound.`}
      />
    </article>
  )
}

function Action({ children, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="grid size-8 place-items-center rounded-full bg-black/25 text-white drop-shadow-md backdrop-blur-[2px]">
        {children}
      </span>
      <span className="sr-only">{label}</span>
    </div>
  )
}

export default function InstagramSection() {
  const phoneRef = useRef(null)
  const touchStartYRef = useRef(null)
  const navigationLockRef = useRef(false)
  const navigationTimerRef = useRef(null)
  const reels = instagramReels.slice(0, 5)
  const [activeReel, setActiveReel] = useState(0)
  const [viewerVisible, setViewerVisible] = useState(
    () => !('IntersectionObserver' in window),
  )
  const configuredCount = reels.filter((reel) => reel.video).length
  const currentReel = reels[activeReel]

  useEffect(() => {
    const phone = phoneRef.current
    if (!phone || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setViewerVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25)
      },
      { threshold: [0, 0.15, 0.25, 0.5] },
    )

    observer.observe(phone)
    return () => observer.disconnect()
  }, [])

  useEffect(
    () => () => {
      if (navigationTimerRef.current) window.clearTimeout(navigationTimerRef.current)
    },
    [],
  )

  const goToReel = (nextIndex) => {
    if (navigationLockRef.current) return false

    const safeIndex = Math.min(Math.max(nextIndex, 0), reels.length - 1)
    if (safeIndex === activeReel) return false

    navigationLockRef.current = true
    setActiveReel(safeIndex)
    navigationTimerRef.current = window.setTimeout(() => {
      navigationLockRef.current = false
    }, 920)
    return true
  }

  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) < 14) return
    const direction = event.deltaY > 0 ? 1 : -1
    const nextIndex = activeReel + direction

    if (nextIndex >= 0 && nextIndex < reels.length) {
      event.preventDefault()
      goToReel(nextIndex)
    }
  }

  const handleTouchStart = (event) => {
    touchStartYRef.current = event.touches[0]?.clientY ?? null
  }

  const handleTouchEnd = (event) => {
    const startY = touchStartYRef.current
    const endY = event.changedTouches[0]?.clientY
    touchStartYRef.current = null

    if (startY === null || endY === undefined) return
    const distance = startY - endY
    if (Math.abs(distance) < 42) return

    const direction = distance > 0 ? 1 : -1
    const nextIndex = activeReel + direction

    if (nextIndex >= 0 && nextIndex < reels.length) {
      goToReel(nextIndex)
    } else {
      window.scrollBy({ top: direction * 220, behavior: 'smooth' })
    }
  }

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    goToReel(activeReel + (event.key === 'ArrowDown' ? 1 : -1))
  }

  return (
    <section id="instagram" className="relative scroll-mt-24 overflow-hidden px-4 py-14 text-white sm:px-8 lg:px-[5vw] lg:py-20">
      <img
        className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center saturate-[1.08]"
        src={images.gold}
        alt=""
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#441e0b]/80 via-[#441e0b]/60 to-[#220d04]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_35%,rgba(214,168,74,.22),transparent_29%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2rem] border border-white/20 bg-[#2c1308]/60 p-5 shadow-2xl shadow-black/35 backdrop-blur-xl sm:p-8 lg:grid-cols-[1fr_360px] lg:gap-[7vw] lg:p-12">
        <Reveal className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.11em] text-white/85 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#62df84] shadow-[0_0_12px_rgba(98,223,132,.8)]" />
            {configuredCount} reels ready to watch
          </div>
          <p className={`${eyebrow} text-[#f4cf82]`}>From our Instagram</p>
          <h2 className="max-w-2xl font-serif text-4xl font-normal leading-[1.02] tracking-[-0.045em] sm:text-5xl">
            Scroll, watch and discover - one Reel at a time.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">
            Reels play with sound when your browser allows it. Swipe or scroll
            on the clean phone screen to browse one Reel at a time.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f5a23b] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white no-underline shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="instagram" />
              View Instagram
            </a>
            <span className="text-[11px] font-medium uppercase tracking-[0.11em] text-white/55">
              Swipe / Scroll / Sound on
            </span>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[380px]">
          <div
            ref={phoneRef}
            className="relative mx-auto h-[clamp(520px,68svh,610px)] aspect-[10/18.5] max-w-full"
          >
            <div className="pointer-events-none absolute -inset-9 rounded-full bg-[#d6a84a]/20 blur-3xl" aria-hidden="true" />

            <span className="pointer-events-none absolute -left-[3px] top-[18%] h-8 w-[4px] rounded-l bg-gradient-to-b from-[#8f8a85] via-[#292624] to-[#615d59]" aria-hidden="true" />
            <span className="pointer-events-none absolute -left-[3px] top-[26%] h-14 w-[4px] rounded-l bg-gradient-to-b from-[#8f8a85] via-[#292624] to-[#615d59]" aria-hidden="true" />
            <span className="pointer-events-none absolute -left-[3px] top-[37%] h-14 w-[4px] rounded-l bg-gradient-to-b from-[#8f8a85] via-[#292624] to-[#615d59]" aria-hidden="true" />
            <span className="pointer-events-none absolute -right-[3px] top-[29%] h-20 w-[4px] rounded-r bg-gradient-to-b from-[#8f8a85] via-[#292624] to-[#615d59]" aria-hidden="true" />

            <div className="absolute inset-0 rounded-[3.25rem] bg-[linear-gradient(145deg,#a19d99_0%,#363330_10%,#0a0908_42%,#514d49_78%,#181615_100%)] p-[2px] shadow-[0_36px_72px_-24px_rgba(0,0,0,.95),0_0_0_1px_rgba(255,255,255,.2)]">
              <div className="h-full w-full rounded-[3.12rem] bg-[#050505] p-[5px] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)]">
                <div
                  className="relative h-full w-full touch-none select-none overflow-hidden overscroll-contain rounded-[2.82rem] bg-black outline-none ring-1 ring-white/10"
                  onWheel={handleWheel}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  onKeyDown={handleKeyDown}
                  aria-label="Instagram reels viewer. Swipe or use arrow keys to change reels."
                  tabIndex="0"
                >
                  <div
                    className="absolute inset-0 h-full transform-gpu transition-transform duration-[900ms] ease-[cubic-bezier(.2,.82,.2,1)] will-change-transform"
                    style={{ transform: `translate3d(0, -${activeReel * 100}%, 0)` }}
                  >
                    {reels.map((reel, index) => (
                      reel.video ? (
                        <ReelVideo
                          key={reel.video}
                          poster={fallbackPosters[index % fallbackPosters.length]}
                          reel={reel}
                          shouldPlay={viewerVisible && index === activeReel}
                        />
                      ) : (
                        <div className="relative h-full w-full shrink-0 bg-[#0b0705]" key={`empty-${index}`}>
                          <img className="h-full w-full object-cover opacity-50" src={fallbackPosters[index % fallbackPosters.length]} alt="" />
                        </div>
                      )
                    ))}
                  </div>

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-52 bg-gradient-to-t from-black/95 via-black/58 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 z-20 rounded-[2.82rem] shadow-[inset_0_0_14px_rgba(0,0,0,.3),inset_0_-32px_34px_-24px_rgba(0,0,0,.95)] ring-1 ring-inset ring-white/10" />

                  <div className="pointer-events-none absolute left-1/2 top-3 z-50 h-[25px] w-[88px] -translate-x-1/2 rounded-full bg-[#030303] shadow-[0_2px_8px_rgba(0,0,0,.6)] ring-1 ring-black" aria-label="iPhone dynamic island">
                    <span className="absolute right-[12px] top-1/2 size-[6px] -translate-y-1/2 rounded-full bg-[#0a1323] shadow-[inset_0_0_3px_rgba(70,116,202,.75)] ring-1 ring-[#1d2942]" />
                  </div>

                  <div className="pointer-events-none absolute bottom-[26%] right-2.5 z-30 flex flex-col items-center gap-2">
                    <Action label="Like"><Icon name="heart" className="size-[18px]" /></Action>
                    <Action label="Comment"><Icon name="comment" className="size-[18px]" /></Action>
                    <Action label="Share"><Icon name="send" className="size-[18px]" /></Action>
                  </div>

                  <div className="absolute bottom-5 left-4 right-3 z-30 text-left text-white">
                    <div className="grid grid-cols-[30px_minmax(0,1fr)_auto] items-center gap-2">
                      <a
                        className="grid size-[30px] place-items-center rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px]"
                        href={business.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open Shri Vishwakarma Jewellers on Instagram"
                      >
                        <img className="h-full w-full rounded-full bg-white object-contain p-0.5" src="/logo.png" alt="" />
                      </a>
                      <a
                        className="whitespace-nowrap text-[9px] font-semibold text-white no-underline drop-shadow-md"
                        href={business.instagram}
                        target="_blank"
                        rel="noreferrer"
                      >
                        vishwakarmajewellers_akola
                      </a>
                      <a
                        className="rounded-md border border-white/65 bg-white/10 px-2 py-1 text-[8px] font-semibold text-white no-underline backdrop-blur-sm transition hover:bg-white hover:text-black"
                        href={business.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Follow Shri Vishwakarma Jewellers on Instagram"
                      >
                        Follow
                      </a>
                    </div>
                    <p className="mt-2 text-[10px] font-semibold leading-4 drop-shadow-md">
                      {currentReel?.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[9px] leading-[1.45] text-white/90 drop-shadow-md">
                      {currentReel?.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </Reveal>
      </div>
    </section>
  )
}
