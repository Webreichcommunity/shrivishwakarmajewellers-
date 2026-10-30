import { siteUrl } from '../../data.js'

export default function ShareButtons({ article }) {
  const url = `${siteUrl}/blog/${article.slug}/`

  const share = async () => {
    if (navigator.share) {
      await navigator.share({ title: article.title, text: article.excerpt, url })
    } else {
      await navigator.clipboard.writeText(url)
    }
  }

  return (
    <div className="grid gap-2 bg-[#e6d3ce] p-5">
      <span className="text-[11px] font-black uppercase tracking-[0.12em] text-[#9a5a3b]">Share this guide</span>
      <button className="border-0 border-b border-[#441e0b]/20 bg-transparent py-2 text-left text-[11px] font-bold text-[#441e0b]" type="button" onClick={share}>
        Share / copy link
      </button>
      <a className="border-b border-[#441e0b]/20 py-2 text-[11px] font-bold no-underline" href={`https://wa.me/?text=${encodeURIComponent(`${article.title} ${url}`)}`} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </div>
  )
}
