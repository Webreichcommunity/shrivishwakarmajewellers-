import { sectionPad } from '../../styles.js'
import ArticleCards from './ArticleCards.jsx'
import Button from '../ui/Button.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function JournalPreview() {
  return (
    <section className={`${sectionPad} bg-[#ece5e0]`}>
      <div className="mb-9 flex flex-col items-start justify-between gap-4 lg:mb-12 lg:flex-row lg:items-end">
        <SectionHeading
          label="The jewellery journal"
          title="Choose with more confidence"
          text="Clear, practical guides designed to make your showroom conversation more useful."
        />
        <Button href="/blog/" variant="darkOutline">View all articles</Button>
      </div>
      <ArticleCards limit={3} />
    </section>
  )
}
