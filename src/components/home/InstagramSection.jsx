import { useEffect, useRef, useState } from 'react'
import { business, images } from '../../data.js'
import { instagramReels } from '../../instagramReels.js'
import { eyebrow } from '../../styles.js'
import Reveal from '../ui/Reveal.jsx'

const fallbackImages = [
  images.heroDetail,
  images.hero,
  images.diamond,
  images.gold,
  images.gemstone,
]

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}

function ArrowGlyph({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-4 ${direction === 'up' ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      aria-hidden="true"
    >
      <path d="m6.5 9.5 5.5 5 5.5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor" aria-hidden="true">
      <path d="M8.2 5.7a1 1 0 0 1 1.52-.85l9.05 6.3a1 1 0 0 1 0 1.7l-9.05 6.3a1 1 0 0 1-1.52-.85V5.7Z" />
    </svg>
  )
}

function VolumeGlyph({ muted }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 10v4h3l4 3V7l-4 3H5Z" strokeLinejoin="round" />
      {muted ? (
        <path d="m16 10 4 4m0-4-4 4" strokeLinecap="round" />
      ) : (
        <path d="M16 9.5c1.5 1.4 1.5 3.6 0 5M18.5 7c3 2.8 3 7.2 0 10" strokeLinecap="round" />
      )}
    </svg>
  )
}

function ReelSlide({ index, muted, reel, setMuted, shouldPlay }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !reel.video) return undefined

    if (shouldPlay) {
      const playRequest = video.play()
      playRequest?.catch(() => {
        // The visible play control remains available if a browser blocks autoplay.
      })
    } else {
      video.pause()
      video.currentTime = 0
    }

    return undefined
  }, [reel.video, shouldPlay])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  return (
    <article
      className="relative h-full w-full shrink-0 overflow-hidden bg-[#0b0705]"
      aria-label={`Reel ${index + 1}: ${reel.title}`}
    >
      {reel.video ? (
        <video
          ref={videoRef}
          className="h-full w-full cursor-pointer object-cover"
          src={reel.video}
          poster={fallbackImages[index % fallbackImages.length]}
          muted={muted}
          loop
          playsInline
          preload={shouldPlay ? 'auto' : 'metadata'}
          onClick={togglePlayback}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : (
        <img
          className="h-full w-full object-cover opacity-75"
          src={fallbackImages[index % fallbackImages.length]}
          alt=""
          loading="lazy"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/85" />

      {!playing && shouldPlay && reel.video && (
        <button
          className="absolute left-1/2 top-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/55 bg-black/35 text-white shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-black/55"
          type="button"
          onClick={togglePlayback}
          aria-label="Play reel"
        >
          <PlayGlyph />
        </button>
      )}

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 pb-8 text-white">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <img className="size-8 rounded-full bg-[#441e0b] object-contain p-0.5 ring-1 ring-white/60" src="/logo.png" alt="" />
              <strong className="truncate text-[10px] font-medium">@vishwakarmajewellers_akola</strong>
            </div>
            <p className="mt-3 font-serif text-xl leading-tight">{reel.title}</p>
            <a
              className="mt-2 inline-flex text-[9px] font-medium uppercase tracking-[0.12em] text-white/70 no-underline hover:text-white"
              href={reel.url || business.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Open on Instagram ↗
            </a>
          </div>

          {reel.video && (
            <button
              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition hover:bg-black/60"
              type="button"
              onClick={() => setMuted((current) => !current)}
              aria-label={muted ? 'Turn reel sound on' : 'Mute reel'}
            >
              <VolumeGlyph muted={muted} />
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default function InstagramSection() {
  const phoneRef = useRef(null)
  const touchStartYRef = useRef(null)
  const navigationLockRef = useRef(false)
  const navigationTimerRef = useRef(null)
  const [activeReel, setActiveReel] = useState(0)
  const [muted, setMuted] = useState(true)
  const [viewerVisible, setViewerVisible] = useState(
    () => !('IntersectionObserver' in window),
  )
  const reels = instagramReels.slice(0, 5)
  const configuredCount = reels.filter((reel) => reel.video).length

  useEffect(() => {
    const phone = phoneRef.current
    if (!phone || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        setViewerVisible(entry.isIntersecting && entry.intersectionRatio >= 0.4)
      },
      { threshold: [0, 0.2, 0.4, 0.6] },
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
    }, 720)
    return true
  }

  const handleWheel = (event) => {
    if (Math.abs(event.deltaY) < 14) return
    const direction = event.deltaY > 0 ? 1 : -1
    if (goToReel(activeReel + direction)) event.preventDefault()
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
    goToReel(activeReel + (distance > 0 ? 1 : -1))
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
      <div className="absolute inset-0 bg-gradient-to-br from-[#441e0b]/78 via-[#441e0b]/55 to-[#2c1308]/82" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_35%,rgba(214,168,74,.2),transparent_30%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2rem] border border-white/25 bg-[#2c1308]/58 p-5 shadow-2xl shadow-black/35 backdrop-blur-xl sm:p-8 lg:grid-cols-[1fr_380px] lg:gap-[7vw] lg:p-12">
        <Reveal className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[9px] font-medium uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[#62df84] shadow-[0_0_12px_rgba(98,223,132,.8)]" />
            {configuredCount} of 5 reels ready
          </div>
          <p className={`${eyebrow} text-[#f4cf82]`}>From our Instagram</p>
          <h2 className="max-w-2xl font-serif text-4xl font-normal leading-[1.02] tracking-[-0.045em] sm:text-5xl">
            Scroll, watch and discover—one Reel at a time.
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/75">
            Reels start muted when the phone enters view, pause when you leave,
            and change smoothly one at a time with every swipe or scroll.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-11 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f5a23b] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white no-underline shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              href={business.instagram}
              target="_blank"
              rel="noreferrer"
            >
              <InstagramGlyph />
              View Instagram
            </a>
            <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-white/50">
              Swipe · Scroll · Arrow keys
            </span>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-[360px]">
          <div
            ref={phoneRef}
            className="relative h-[min(72svh,650px)] min-h-[530px] overflow-hidden rounded-[2.8rem] border-[7px] border-[#16110f] bg-black p-1.5 shadow-2xl shadow-black/60 ring-1 ring-white/20"
          >
            <div className="relative z-20 flex h-11 items-center justify-between px-3 text-white">
              <div className="flex items-center gap-1.5" aria-label="Window controls">
                <span className="size-2.5 rounded-full bg-[#ff5f57] shadow-[0_0_8px_rgba(255,95,87,.35)]" />
                <span className="size-2.5 rounded-full bg-[#febc2e] shadow-[0_0_8px_rgba(254,188,46,.3)]" />
                <span className="size-2.5 rounded-full bg-[#28c840] shadow-[0_0_8px_rgba(40,200,64,.3)]" />
              </div>

              <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
                <InstagramGlyph />
                <strong className="text-xs font-medium">Reels</strong>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="mr-0.5 rounded-full bg-white/10 px-2 py-1 text-[9px] font-medium backdrop-blur-md" aria-live="polite">
                  {activeReel + 1}/{reels.length}
                </span>
                <button
                  className="grid size-7 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25"
                  type="button"
                  onClick={() => goToReel(activeReel - 1)}
                  disabled={activeReel === 0}
                  aria-label="Previous reel"
                >
                  <ArrowGlyph direction="up" />
                </button>
                <button
                  className="grid size-7 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25"
                  type="button"
                  onClick={() => goToReel(activeReel + 1)}
                  disabled={activeReel === reels.length - 1}
                  aria-label="Next reel"
                >
                  <ArrowGlyph direction="down" />
                </button>
              </div>
            </div>

            <div
              className="relative h-[calc(100%-2.75rem)] touch-none overflow-hidden rounded-b-[2.15rem] bg-black outline-none"
              onWheel={handleWheel}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onKeyDown={handleKeyDown}
              aria-label="Instagram reels viewer"
              tabIndex="0"
            >
              <div
                className="h-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] will-change-transform"
                style={{ transform: `translate3d(0, -${activeReel * 100}%, 0)` }}
              >
                {reels.map((reel, index) => (
                  <ReelSlide
                    index={index}
                    key={`${reel.url || 'empty'}-${index}`}
                    muted={muted}
                    reel={reel}
                    setMuted={setMuted}
                    shouldPlay={viewerVisible && index === activeReel}
                  />
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-3 left-1/2 z-30 h-1 w-24 -translate-x-1/2 rounded-full bg-white/75" />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[0.14em] text-white/55">
            <span className={`size-1.5 rounded-full ${viewerVisible ? 'bg-[#62df84]' : 'bg-white/30'}`} />
            {viewerVisible ? 'Autoplay active · Swipe for next' : 'Autoplay pauses off screen'}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
