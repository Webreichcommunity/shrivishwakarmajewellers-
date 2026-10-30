import { motion } from 'framer-motion'
import { business, images } from '../../data.js'
import { sectionPad } from '../../styles.js'
import SectionHeading from '../ui/SectionHeading.jsx'

const openStreetMap =
  'https://www.openstreetmap.org/export/embed.html?bbox=76.9929%2C20.7040%2C77.0049%2C20.7120&layer=mapnik&marker=20.708047%2C76.998915'

export default function ShowroomMap() {
  return (
    <section className={`${sectionPad} bg-[#e6d3ce]`}>
      <SectionHeading
        label="Find the showroom"
        title="Right in the heart of Akola"
        text="Zoom, move around the map, or open directions when you are ready to visit."
      />
      <motion.div
        className="relative overflow-hidden rounded-[2rem] border border-[#441e0b]/15 bg-[#f8f3ef] shadow-2xl shadow-[#441e0b]/15"
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <iframe
          className="h-[430px] w-full border-0 sm:h-[520px]"
          src={openStreetMap}
          title="Map showing Shri Vishwakarma Jewellers in Akola"
          loading="lazy"
          allowFullScreen
        />
        <motion.a
          className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/50 bg-[#441e0b]/85 p-3 text-white no-underline shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md sm:p-4"
          href={business.maps}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 28, scale: 0.92 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.65 }}
        >
          <motion.span
            className="size-16 shrink-0 overflow-hidden rounded-full border-2 border-[#d6a84a] sm:size-20"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <img className="h-full w-full object-cover" src={images.showroom} alt="Shri Vishwakarma Jewellers showroom" />
          </motion.span>
          <span>
            <small className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#d6a84a]">Shri Vishwakarma Jewellers</small>
            <strong className="mt-1 block font-serif text-base font-normal sm:text-lg">Opposite Municipal Corporation</strong>
            <span className="mt-1 block text-[11px] leading-4 text-white/65">Mahatma Gandhi Road, Akola · Open directions →</span>
          </span>
        </motion.a>
      </motion.div>
    </section>
  )
}
