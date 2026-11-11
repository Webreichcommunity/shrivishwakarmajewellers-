import { images } from '../data.js'
import { sectionPad } from '../styles.js'
import ArticleCards from '../components/shared/ArticleCards.jsx'
import VisitCta from '../components/shared/VisitCta.jsx'
import PageHero from '../components/ui/PageHero.jsx'

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="The jewellery journal"
        title="Useful knowledge, thoughtfully shared."
        text="Practical guides on hallmarking, diamonds, gifting and care—written to help you ask better questions and choose with confidence."
        image={images.blogHero}
        imageAlt="Heritage craftsmanship books and jewellery sketches in an editorial still life"
      />
      <section className={`${sectionPad} bg-[#ece5e0]`}>
        <ArticleCards />
      </section>
      <VisitCta />
    </>
  )
}
