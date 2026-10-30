import { blogs } from '../../content/blogs/index.js'
import Reveal from '../ui/Reveal.jsx'

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export default function ArticleCards({ limit }) {
  const articles = typeof limit === 'number' ? blogs.slice(0, limit) : blogs

  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {articles.map((article, index) => (
        <Reveal
          as="article"
          className="group w-[82vw] max-w-[330px] shrink-0 snap-center bg-[#f8f3ef] md:w-auto md:max-w-none"
          delay={index * 0.05}
          key={article.slug}
        >
          <a className="relative block aspect-[1.35] overflow-hidden" href={`/blog/${article.slug}/`}>
            <img
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              src={article.image}
              alt={article.imageAlt}
              loading="lazy"
            />
            <span className="absolute left-3 top-3 bg-[#441e0b] px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white">{article.category}</span>
          </a>
          <div className="p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#9a7969]">
              {dateFormatter.format(new Date(`${article.date}T12:00:00`))} · {article.readTime}
            </p>
            <h3 className="my-2.5 font-serif text-2xl font-normal leading-tight text-[#441e0b]">
              <a className="no-underline" href={`/blog/${article.slug}/`}>{article.title}</a>
            </h3>
            <p className="text-xs leading-6 text-[#795f52]">{article.excerpt}</p>
            <a className="mt-3 inline-flex gap-3 text-[11px] font-medium uppercase tracking-[0.1em] no-underline" href={`/blog/${article.slug}/`}>
              Read article <span>→</span>
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
