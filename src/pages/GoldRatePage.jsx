import { useEffect, useState } from 'react'
import { goldRateUrl } from '../data.js'

export default function GoldRatePage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadingFallback = window.setTimeout(() => setIsLoading(false), 8000)
    return () => window.clearTimeout(loadingFallback)
  }, [])

  return (
    <section className="bg-[#f8f3ef]" aria-labelledby="gold-rate-title">
      <div className="flex flex-col gap-2 border-b border-[#441e0b]/15 bg-[#ece5e0] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-[5vw]">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a5a3b]">
            Live rate board
          </p>
          <h1
            className="mt-1 font-serif text-3xl font-normal tracking-[-0.03em] text-[#441e0b] sm:text-4xl"
            id="gold-rate-title"
          >
            Today&apos;s Gold Rate
          </h1>
        </div>
        <p className="max-w-md text-xs leading-5 text-[#73584a] sm:text-right">
          Latest rates from Shri Vishwakarma Jewellers, displayed securely within our website.
        </p>
      </div>

      <div className="relative min-h-[620px] bg-white">
        {isLoading && (
          <div
            className="absolute inset-0 z-10 grid place-items-center bg-[#f8f3ef]"
            role="status"
            aria-live="polite"
          >
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="size-10 animate-spin rounded-full border-2 border-[#d6a84a]/30 border-t-[#9a5a3b]" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#73584a]">
                Loading today&apos;s gold rate
              </p>
            </div>
          </div>
        )}

        <iframe
          className="block h-[calc(100svh-7rem)] min-h-[620px] w-full border-0 bg-white"
          src={goldRateUrl}
          title="Live gold rates from Shri Vishwakarma Jewellers"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setIsLoading(false)}
        >
          <p>
            Your browser cannot display the live gold rate board.{' '}
            <a href={goldRateUrl}>View today&apos;s gold rate</a>.
          </p>
        </iframe>
      </div>
    </section>
  )
}
