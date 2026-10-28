import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function TypewriterWord() {
  const words = useMemo(() => ['story', 'legacy', 'journey', 'memory'], [])
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [deleting, setDeleting] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined

    const word = words[wordIndex]
    let delay = deleting ? 48 : 78
    if (!deleting && text === word) delay = 2200
    if (deleting && text === '') delay = 220

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setWordIndex((index) => (index + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [deleting, reducedMotion, text, wordIndex, words])

  return (
    <span
      className="relative mt-2 inline-flex min-w-[7.5ch] items-baseline justify-center whitespace-nowrap font-serif text-[1.12em] italic tracking-[-0.065em] text-[#e5bd69] sm:mt-0 sm:ml-1 lg:justify-start"
      aria-live="polite"
    >
      <span className="relative z-10 drop-shadow-[0_4px_18px_rgba(214,168,74,0.22)]">
        {reducedMotion ? words[0] : text}
      </span>
      <span
        className="absolute -bottom-[0.03em] left-[2%] h-px w-[92%] origin-left bg-gradient-to-r from-transparent via-[#d6a84a] to-transparent opacity-80"
        aria-hidden="true"
      />
      <span
        className="ml-1.5 inline-block h-[0.78em] w-[2px] animate-pulse bg-[#e5bd69] shadow-[0_0_10px_rgba(229,189,105,.7)]"
        aria-hidden="true"
      />
    </span>
  )
}
