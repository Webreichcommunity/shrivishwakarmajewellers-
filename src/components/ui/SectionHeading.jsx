import { eyebrow, sectionTitle } from '../../styles.js'
import Reveal from './Reveal.jsx'

export default function SectionHeading({ label, title, text, center = false }) {
  return (
    <Reveal
      className={`mb-9 max-w-3xl lg:mb-12 ${center ? 'mx-auto text-center' : ''}`}
    >
      <p className={eyebrow}>{label}</p>
      <h2 className={sectionTitle}>{title}</h2>
      {text && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-7 text-[#795f52] sm:text-base ${center ? 'mx-auto' : ''}`}
        >
          {text}
        </p>
      )}
    </Reveal>
  )
}
