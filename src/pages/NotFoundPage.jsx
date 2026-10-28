import { eyebrow } from '../styles.js'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  return (
    <section className="min-h-[70svh] bg-[#441e0b] px-5 pb-16 pt-28 text-white sm:px-8 lg:px-[8vw] lg:pt-36">
      <p className={`${eyebrow} text-[#e6d3ce]`}>404 · Page not found</p>
      <h1 className="max-w-4xl font-serif text-5xl font-normal leading-[.98] tracking-[-0.055em] sm:text-7xl">
        This page has slipped out of the jewellery box.
      </h1>
      <p className="mt-5 text-base text-white/70">Return home or continue exploring our collections.</p>
      <div className="mt-7 flex flex-wrap gap-2">
        <Button href="/">Return home</Button>
        <Button href="/collections/" variant="light">View collections</Button>
      </div>
    </section>
  )
}
