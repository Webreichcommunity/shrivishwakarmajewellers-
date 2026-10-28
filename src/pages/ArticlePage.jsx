import { getBlogBySlug } from '../content/blogs/index.js'
import { business } from '../data.js'
import { eyebrow } from '../styles.js'
import ShareButtons from '../components/articles/ShareButtons.jsx'
import JournalPreview from '../components/shared/JournalPreview.jsx'
import Button from '../components/ui/Button.jsx'
import NotFoundPage from './NotFoundPage.jsx'

const articleDate = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export default function ArticlePage({ slug }) {
  const article = getBlogBySlug(slug)
  if (!article) return <NotFoundPage />

  return (
    <>
      <article className="bg-[#ece5e0]">
        <header className="bg-[#441e0b] px-5 pb-12 pt-24 text-white sm:px-8 lg:px-[max(6vw,calc((100vw-1050px)/2))] lg:pb-16 lg:pt-28">
          <a className="mb-8 inline-block text-[10px] font-black uppercase tracking-[0.12em] text-[#e6d3ce] no-underline" href="/blog/">← All articles</a>
          <p className={`${eyebrow} text-[#e6d3ce]`}>{article.category}</p>
          <h1 className="max-w-4xl font-serif text-5xl font-normal leading-[.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/70">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap gap-5 text-[9px] font-black uppercase tracking-[0.1em] text-[#e6d3ce]">
            <span>{article.author}</span>
            <span>{articleDate.format(new Date(`${article.date}T12:00:00`))}</span>
            <span>{article.readTime}</span>
          </div>
        </header>

        <div className="mx-auto h-[44vw] max-h-[620px] min-h-[260px] max-w-[1320px]">
          <img className="h-full w-full object-cover" src={article.image} alt={article.imageAlt} />
        </div>

        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,680px)_280px] lg:py-20">
          <div className="[&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-normal [&_h2]:tracking-[-0.03em] [&_h2]:text-[#441e0b] [&_p]:mb-5 [&_p]:font-serif [&_p]:text-base [&_p]:leading-8 [&_p]:text-[#62493c] [&>p:first-child]:text-xl">
            {article.content}
            <div className="mt-12 border-t border-[#441e0b]/20 pt-6">
              <h2>References</h2>
              <p>Authoritative resources used for general educational context:</p>
              {article.references.map((reference) => (
                <a className="my-2 block text-xs font-bold text-[#8b492b]" href={reference.url} target="_blank" rel="noreferrer" key={reference.url}>
                  {reference.label} ↗
                </a>
              ))}
            </div>
            <div className="mt-8 border border-[#441e0b]/20 p-4 text-xs leading-6 text-[#62493c]">
              This article provides general information, not a product certificate or valuation.
              Confirm the details of the specific article, invoice and applicable policy at the showroom.
            </div>
          </div>
          <aside>
            <div className="mb-3 bg-[#e6d3ce] p-5">
              <p className={eyebrow}>Need personal guidance?</p>
              <h3 className="mb-5 font-serif text-2xl font-normal leading-tight text-[#441e0b]">Continue the conversation at our Akola showroom.</h3>
              <Button href={`https://wa.me/${business.rawPhone}`}>WhatsApp us</Button>
            </div>
            <ShareButtons article={article} />
          </aside>
        </div>
      </article>
      <JournalPreview />
    </>
  )
}
