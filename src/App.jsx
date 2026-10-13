import { useEffect, useState } from 'react'

const business = {
  name: 'Shri Vishwakarma Jewellers',
  legalName: 'SHRI VISHWAKARMA JEWELLERS',
  founded: '1993',
  phone: '+91 91582 62728',
  rawPhone: '919158262728',
  email: 'support@shrivishwakarmajewellers.in',
  address: '421, OPPOSITE MUNCIPAL CORPORATION, MAHATMA GANDHI ROAD, AKOLA, Akola, Maharashtra, 444001',
  hours: 'Open daily, 10:00 AM to 8:00 PM',
  maps: 'https://maps.app.goo.gl/3ga19sLVtGfBjeSQ9',
  instagram: 'https://www.instagram.com/vishwakarmajewellers_akola?utm_source=ig_web_button_share_sheet&srtk=ZDNlZDc0MzIxNw==',
  facebook: 'https://www.facebook.com/vishwakarmajewellersakola/',
}

const siteUrl = 'https://shrivishwakarmajewellers.in'

const imageKitImages = {
  heroMain: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_7b937Edtl.png',
  heroSmallOne: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_toltwZL1b.png',
  heroSmallTwo: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_Teeok1926.png',
  gold: 'https://images.pexels.com/photos/28933799/pexels-photo-28933799.jpeg',
  diamond: 'https://images.pexels.com/photos/10976653/pexels-photo-10976653.jpeg',
  silver: 'https://images.pexels.com/photos/5038944/pexels-photo-5038944.jpeg',
  polki: 'https://ishhaara.com/cdn/shop/files/ishhaara-layered-polki-necklace-set-17861503804175.jpg?v=1781081946&width=713',
  gemstone: 'https://images.pexels.com/photos/13038032/pexels-photo-13038032.jpeg',
  showroom: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_2neXllt9-.png',
}

const collections = [
  {
    name: 'Gold Jewellery',
    text: 'Traditional and modern gold designs for weddings, daily wear and family occasions.',
    image: imageKitImages.gold,
  },
  {
    name: 'Diamond Jewellery',
    text: 'Natural and lab grown diamond jewellery with certification guidance.',
    image: imageKitImages.diamond,
  },
  {
    name: 'Silver Jewellery',
    text: 'Silver jewellery, articles, utensils, gift items and everyday essentials.',
    image: imageKitImages.silver,
  },
  {
    name: 'Polki Jewellery',
    text: 'Occasion-ready polki pieces with a rich handcrafted finish.',
    image: imageKitImages.polki,
  },
  {
    name: 'Gemstones',
    text: 'Gemstone jewellery and malas selected for meaningful gifting and wear.',
    image: imageKitImages.gemstone,
  },
]

const services = [
  'Custom jewellery on order',
  'Jewellery repairs',
  'Hallmarked jewellery',
  'IGI certified diamonds',
  'Certified platinum',
  'Diamond buyback at 90% value',
]

const policies = [
  {
    label: 'Orders',
    title: 'No online orders yet',
    text: 'This website does not collect enquiries, payments or online orders. Customers should call, message or visit the showroom.',
  },
  {
    label: 'Exchange',
    title: 'Buyback and exchange',
    text: 'Diamond buyback is available at 90% value. Other exchange and repair requests are handled after product and bill verification.',
  },
  {
    label: 'Privacy',
    title: 'Simple privacy note',
    text: 'The site has no enquiry form and does not collect payment data. Third-party links may be handled by their own providers.',
  },
  {
    label: 'Terms',
    title: 'Confirm before purchase',
    text: 'Product availability, pricing, making charges, certification and service eligibility should be confirmed with the showroom.',
  },
]

const verificationDetails = [
  ['Business name', business.name],
  ['Legal name as per GST', business.legalName],
  ['Showroom address', business.address],
  ['Primary phone', business.phone],
  ['Business email', business.email],
  ['GST number', '27ADBFS5406Q1ZM'],
  ['Opening hours', business.hours],
  ['Website purpose', 'Informational showroom website. No online orders or payments.'],
]

const experienceSteps = [
  {
    title: 'Discuss your requirement',
    text: 'Call, message or visit the showroom to check availability, budget, design preference and certification needs.',
  },
  {
    title: 'Review jewellery in person',
    text: 'Customers can inspect designs, purity, certificates and service terms directly with the showroom team.',
  },
  {
    title: 'Confirm service clearly',
    text: 'Custom orders, repairs, buyback and exchange support are handled with direct showroom verification.',
  },
]

const supportNumbers = ['+91 73851 92299', '+91 70207 54007']

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Collections', href: '/collections' },
  { label: 'Services', href: '/services' },
  { label: 'Policies', href: '/policies' },
  { label: 'Contact', href: '/contact' },
]

const routeMeta = {
  home: {
    path: '/',
    title: 'Shri Vishwakarma Jewellers | Akola Jewellery Showroom',
    description:
      'Shri Vishwakarma Jewellers is a trusted jewellery showroom at 421, OPPOSITE MUNCIPAL CORPORATION, MAHATMA GANDHI ROAD, AKOLA, Akola, Maharashtra, 444001. Email support@shrivishwakarmajewellers.in for direct support.',
  },
  about: {
    path: '/about/',
    title: 'About Shri Vishwakarma Jewellers | Akola',
    description:
      'Learn about Shri Vishwakarma Jewellers, a trusted Akola jewellery showroom established in 1993 with hallmarked jewellery, certified diamonds and direct showroom service.',
  },
  contact: {
    path: '/contact/',
    title: 'Contact Shri Vishwakarma Jewellers | Mahatma Gandhi Road Akola',
    description:
      'Contact Shri Vishwakarma Jewellers at 421, OPPOSITE MUNCIPAL CORPORATION, MAHATMA GANDHI ROAD, AKOLA, Akola, Maharashtra, 444001. Email support@shrivishwakarmajewellers.in, call, get directions and view showroom hours.',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: business.name,
  legalName: business.legalName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/logo.png`,
  foundingDate: business.founded,
  telephone: business.phone,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '421, OPPOSITE MUNCIPAL CORPORATION, MAHATMA GANDHI ROAD, AKOLA',
    addressLocality: 'Akola',
    addressRegion: 'Maharashtra',
    postalCode: '444001',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '20:00',
    },
  ],
  sameAs: [business.instagram, business.facebook],
  hasMap: business.maps,
}

function getRoute() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  if (pathname === '/about') {
    return 'about'
  }

  if (pathname === '/contact') {
    return 'contact'
  }

  return 'home'
}

function updateMeta(meta) {
  document.title = meta.title

  const setMeta = (selector, attribute, value) => {
    const tag = document.querySelector(selector)
    if (tag) {
      tag.setAttribute(attribute, value)
    }
  }

  setMeta('meta[name="description"]', 'content', meta.description)
  setMeta('meta[property="og:title"]', 'content', meta.title)
  setMeta('meta[property="og:description"]', 'content', meta.description)
  setMeta('meta[property="og:url"]', 'content', `${siteUrl}${meta.path}`)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${siteUrl}${meta.path}`)
}

function ImageFrame({
  src,
  alt,
  className = '',
  imageClassName = '',
  fallbackClassName = '',
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-lg border border-[#f1ca75]/25 bg-[#071432] shadow-2xl shadow-slate-950/30 ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${imageClassName}`}
        />
      ) : (
        <div
          className={`flex h-full min-h-[inherit] w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,rgba(241,202,117,0.22),transparent_34%),linear-gradient(145deg,#0b244d,#020a1c)] ${fallbackClassName}`}
          aria-label={alt}
        >
          <img
            src="/logo.png"
            alt=""
            className="w-[min(62%,320px)] drop-shadow-[0_24px_32px_rgba(0,0,0,0.42)]"
          />
        </div>
      )}
    </div>
  )
}

function Button({ href, children, variant = 'primary' }) {
  const variants = {
    primary:
      'border-[#ffe1a0]/60 bg-gradient-to-br from-[#ffe1a0] to-[#d6a84a] text-[#061634] shadow-lg shadow-[#d6a84a]/15',
    secondary:
      'border-[#ffe1a0]/25 bg-white/10 text-[#fff8e6] hover:border-[#ffe1a0]/50',
    ghost:
      'border-[#ffe1a0]/20 bg-transparent text-[#ffe1a0] hover:bg-white/5',
    light:
      'border-[#0b244d]/20 bg-white text-[#0b244d] hover:border-[#d6a84a]',
  }

  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-lg border px-5 py-3 text-sm font-black transition hover:-translate-y-0.5 ${variants[variant]}`}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  )
}

function Header({ currentPath }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const isActive = (href) => {
    if (href.startsWith('/#')) {
      return false
    }

    return currentPath === href.replace(/\/+$/, '') || (href === '/' && currentPath === '/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#ffe1a0]/15 bg-[#020a1c]/95 px-3 py-3 shadow-xl shadow-black/20 backdrop-blur-xl sm:px-5 md:px-10 lg:px-16">
      <div className="flex items-center justify-between gap-3 sm:gap-6">
        <a
          className="flex min-w-0 flex-1 items-center gap-2 text-[#fff8e6] sm:gap-3 md:flex-none"
          href="/"
          aria-label={`${business.name} home`}
        >
          <img
            src="/logo.png"
            alt=""
            className="h-10 w-10 shrink-0 object-contain drop-shadow-[0_10px_18px_rgba(214,168,74,0.24)] sm:h-14 sm:w-14"
          />
          <span className="min-w-0 whitespace-nowrap text-[13px] font-black leading-none tracking-[0] min-[380px]:text-sm sm:text-base">
            {business.name}
          </span>
        </a>

        <nav
          className="hidden items-center gap-6 text-sm font-extrabold text-[#fff8e6]/75 lg:flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <a
              className={`transition hover:text-[#ffe1a0] ${
                isActive(item.href) ? 'text-[#ffe1a0]' : ''
              }`}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="hidden shrink-0 rounded-lg border border-[#ffe1a0]/25 px-3 py-2 text-xs font-black text-[#ffe1a0] transition hover:bg-white/5 min-[390px]:inline-flex sm:px-4 sm:text-sm"
            href={`tel:${business.rawPhone}`}
          >
            Call
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-lg border border-[#ffe1a0]/25 text-[#ffe1a0] transition hover:bg-white/5 lg:hidden"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-5 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition ${
                  menuOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-2 h-0.5 w-6 bg-current transition ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-4 h-0.5 w-6 bg-current transition ${
                  menuOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 flex min-h-screen flex-col bg-[radial-gradient(circle_at_72%_14%,rgba(241,202,117,0.22),transparent_28%),linear-gradient(135deg,#020a1c,#061634_54%,#0b244d)] px-5 py-5 text-[#fff8e6] transition duration-300 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between gap-3">
          <a className="flex min-w-0 items-center gap-3" href="/" onClick={() => setMenuOpen(false)}>
            <img src="/logo.png" alt="" className="h-12 w-12 object-contain" />
            <span className="text-sm font-black leading-tight">{business.name}</span>
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-lg border border-[#ffe1a0]/25 text-[#ffe1a0]"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            X
          </button>
        </div>

        <nav className="mt-12 grid gap-3" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a
              className={`rounded-lg border px-5 py-4 text-2xl font-black transition ${
                isActive(item.href)
                  ? 'border-[#ffe1a0]/60 bg-[#ffe1a0]/15 text-[#ffe1a0]'
                  : 'border-[#ffe1a0]/15 bg-white/[0.055] text-[#fff8e6]'
              }`}
              href={item.href}
              key={item.label}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto grid gap-3 border-t border-[#ffe1a0]/15 pt-6">
          <Button href={`tel:${business.rawPhone}`}>Call showroom</Button>
          <Button href={`https://wa.me/${business.rawPhone}`} variant="secondary">
            WhatsApp
          </Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_15%,rgba(241,202,117,0.22),transparent_27%),linear-gradient(135deg,#020a1c_0%,#061634_48%,#0b244d_100%)] px-5 py-14 md:px-10 md:py-20 lg:px-16 lg:py-24"
      id="home"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:58px_58px] [mask-image:linear-gradient(90deg,black,transparent_75%)]" />
      <div className="relative z-10 grid min-h-[calc(100vh-160px)] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
            Trusted jewellery showroom in Akola since 1993
          </p>
          <h1 className="max-w-3xl bg-gradient-to-r from-[#fff8e6] via-[#ffe1a0] to-[#d6a84a] bg-clip-text font-serif text-5xl font-bold leading-[0.92] tracking-[0] text-transparent sm:text-6xl lg:text-7xl xl:text-8xl">
            Shri Vishwakarma Jewellers
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[#fff8e6]/75 sm:text-lg">
            Gold, diamond, lab grown diamond, polki, gemstone, silver and gifting
            jewellery crafted for family occasions, everyday elegance and lasting
            trust.
          </p>
          <p className="mt-4 max-w-2xl rounded-lg border border-[#ffe1a0]/20 bg-white/[0.055] px-4 py-3 text-sm font-bold leading-6 text-[#fff8e6]">
            Legal Name as per GST: <span className="text-[#ffe1a0]">{business.legalName}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={`tel:${business.rawPhone}`}>Call showroom</Button>
            <Button href={`https://wa.me/${business.rawPhone}`} variant="secondary">
              Message on WhatsApp
            </Button>
            <Button href={business.maps} variant="ghost">Get directions</Button>
          </div>
          <a
            className="mt-5 block max-w-2xl rounded-lg border border-[#ffe1a0]/25 bg-white/[0.075] px-4 py-4 text-[#fff8e6] shadow-xl shadow-black/10 transition hover:border-[#ffe1a0]/50 hover:bg-white/[0.105]"
            href={business.maps}
            target="_blank"
            rel="noreferrer"
          >
            <span className="block text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
              Showroom address
            </span>
            <strong className="mt-2 block text-sm font-black leading-6 text-[#fff8e6] sm:text-base">
              {business.address}
            </strong>
          </a>
          <div className="mt-10 grid overflow-hidden rounded-lg border border-[#ffe1a0]/15 bg-[#ffe1a0]/15 sm:grid-cols-3">
            {[
              ['31+ years', 'Established 1993'],
              ['10 AM - 8 PM', 'Open every day'],
              ['Mahatma Gandhi Road', '421, OPPOSITE MUNCIPAL CORPORATION, AKOLA'],
            ].map(([title, text]) => (
              <div className="bg-white/[0.055] p-5" key={title}>
                <strong className="block text-lg font-black text-[#fff8e6]">{title}</strong>
                <span className="mt-1 block text-sm text-[#fff8e6]/65">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid min-h-[520px] gap-4 sm:grid-cols-[1fr_0.64fr] sm:grid-rows-2 lg:min-h-[610px]">
          <ImageFrame
            src={imageKitImages.heroMain}
            alt="Shri Vishwakarma Jewellers showroom or featured jewellery"
            className="min-h-[360px] sm:row-span-2"
          />
          <ImageFrame
            src={imageKitImages.heroSmallOne}
            alt="Gold jewellery collection"
            className="min-h-[250px]"
          />
          <ImageFrame
            src={imageKitImages.heroSmallTwo}
            alt="Silver and gifting collection"
            className="min-h-[250px]"
          />
        </div>
      </div>
    </section>
  )
}

function PageHero({ eyebrow, title, text, image, actions }) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_15%,rgba(241,202,117,0.22),transparent_27%),linear-gradient(135deg,#020a1c_0%,#061634_48%,#0b244d_100%)] px-5 py-16 md:px-10 md:py-24 lg:px-16">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:58px_58px] [mask-image:linear-gradient(90deg,black,transparent_75%)]" />
      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[0.95fr_0.75fr]">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
            {eyebrow}
          </p>
          <h1 className="max-w-4xl bg-gradient-to-r from-[#fff8e6] via-[#ffe1a0] to-[#d6a84a] bg-clip-text font-serif text-5xl font-bold leading-[0.95] tracking-[0] text-transparent md:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#fff8e6]/75 sm:text-lg">
            {text}
          </p>
          {actions ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div> : null}
        </div>
        <ImageFrame src={image} alt={title} className="min-h-[360px] lg:min-h-[520px]" />
      </div>
    </section>
  )
}

function TrustBand() {
  const items = [
    ['01', 'Certified products', 'Hallmarked jewellery, IGI certified diamonds and certified platinum.'],
    ['02', 'Custom service', 'Custom jewellery orders, repairs, exchange support and showroom help.'],
    ['03', 'Clear contact identity', `${business.phone} | ${business.email}`],
  ]

  return (
    <section className="grid border-y border-[#ffe1a0]/15 bg-[#071432] md:grid-cols-3">
      {items.map(([number, title, text]) => (
        <div className="border-b border-[#ffe1a0]/15 p-7 md:border-b-0 md:border-r md:p-10 last:md:border-r-0" key={title}>
          <span className="mb-3 block text-sm font-black text-[#f1ca75]">{number}</span>
          <strong className="mb-2 block text-xl font-black text-[#fff8e6]">{title}</strong>
          <p className="m-0 text-[#fff8e6]/70">{text}</p>
        </div>
      ))}
    </section>
  )
}

function Collections() {
  return (
    <section className="bg-gradient-to-b from-[#fff8ea] to-[#f4eee2] px-5 py-16 md:px-10 md:py-24 lg:px-16" id="collections">
      <div className="mb-12 max-w-4xl">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#b88624]">
          Collections
        </p>
        <h2 className="font-serif text-4xl font-bold leading-none tracking-[0] text-[#17213a] md:text-6xl">
          Designed for weddings, gifting and everyday luxury
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-[#697184]">
          A curated showroom range across gold, silver, diamonds, gemstones,
          polki, malas, articles, utensils and thoughtful gift pieces.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {collections.map((collection) => (
          <article
            className="flex h-full min-h-[430px] flex-col overflow-hidden rounded-lg border border-[#0b244d]/10 bg-[#fffdf6] shadow-xl shadow-[#061634]/10"
            key={collection.name}
          >
            <ImageFrame
              src={collection.image}
              alt={`${collection.name} at Shri Vishwakarma Jewellers`}
              className="h-[260px] min-h-0 rounded-none border-0 border-b border-[#0b244d]/10 shadow-none sm:h-[300px] xl:h-[250px]"
              imageClassName="object-cover object-center"
              fallbackClassName="bg-[linear-gradient(135deg,rgba(214,168,74,0.24),transparent),#071432]"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-black text-[#17213a]">{collection.name}</h3>
              <p className="mt-2 text-sm leading-6 text-[#697184]">{collection.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Services() {
  return (
    <section
      className="grid gap-8 bg-[radial-gradient(circle_at_20%_12%,rgba(241,202,117,0.22),transparent_26%),linear-gradient(135deg,#020a1c,#061634_50%,#0b244d)] px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_430px] lg:px-16"
      id="services"
    >
      <div>
        <div className="mb-10 max-w-4xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
            Services
          </p>
          <h2 className="bg-gradient-to-r from-[#fff8e6] via-[#ffe1a0] to-[#d6a84a] bg-clip-text font-serif text-4xl font-bold leading-none tracking-[0] text-transparent md:text-6xl">
            Personal showroom service with proper certification guidance
          </h2>
          <p className="mt-5 max-w-3xl text-base font-medium leading-8 text-[#fff8e6]">
            The website is informational and does not accept online orders right
            now. Customers can contact the showroom or visit directly for
            availability, custom work, repairs and support.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {services.map((service, index) => (
            <div
              className="grid min-h-[96px] grid-cols-[56px_minmax(0,1fr)] items-center rounded-lg border border-[#ffe1a0]/30 bg-[#0b244d]/90 p-5 shadow-xl shadow-black/20"
              key={service}
            >
              <span className="bg-gradient-to-br from-[#ffe1a0] to-[#d6a84a] bg-clip-text text-lg font-black text-transparent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="m-0 text-base font-black text-white">{service}</p>
            </div>
          ))}
        </div>
      </div>
      <aside className="flex flex-col rounded-lg border border-[#ffe1a0]/30 bg-[#fff8ea] p-4 text-[#17213a] shadow-2xl shadow-black/30">
        <ImageFrame
          src={imageKitImages.showroom}
          alt="Shri Vishwakarma Jewellers showroom in Akola"
          className="min-h-[310px] shadow-none"
        />
        <h3 className="mx-2 mt-6 text-xl font-black text-[#17213a]">Visit the showroom</h3>
        <div className="mx-2 mt-5 grid gap-3">
          <div className="rounded-lg border border-[#0b244d]/10 bg-white p-4">
            <span className="block text-xs font-black uppercase tracking-[0.14em] text-[#9c6a12]">
              Showroom hours
            </span>
            <p className="mt-1 m-0 font-black text-[#17213a]">10:00 AM to 8:00 PM</p>
            <p className="mt-1 m-0 text-sm font-medium text-[#5f687d]">Open daily, no weekly off</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <a
              className="rounded-lg border border-[#0b244d]/10 bg-white p-4 font-black text-[#17213a] transition hover:border-[#d6a84a]"
              href={`tel:${business.rawPhone}`}
            >
              Call showroom
              <span className="mt-1 block text-sm font-medium text-[#5f687d]">{business.phone}</span>
            </a>
            <a
              className="rounded-lg border border-[#0b244d]/10 bg-white p-4 font-black text-[#17213a] transition hover:border-[#d6a84a]"
              href={`https://wa.me/${business.rawPhone}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
              <span className="mt-1 block text-sm font-medium text-[#5f687d]">Ask before visiting</span>
            </a>
          </div>
        </div>
      </aside>
    </section>
  )
}

function Experience() {
  return (
    <section className="bg-[#fff8ea] px-5 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#b88624]">
            Showroom experience
          </p>
          <h2 className="font-serif text-4xl font-bold leading-none tracking-[0] text-[#17213a] md:text-6xl">
            A clear jewellery buying journey, handled in person
          </h2>
          <p className="mt-5 text-base font-medium leading-8 text-[#5f687d]">
            Shri Vishwakarma Jewellers is built around direct showroom service.
            Customers can speak with the team, inspect jewellery, confirm
            certificates and understand service terms before making a purchase.
          </p>
        </div>
        <div className="grid gap-4">
          {experienceSteps.map((step, index) => (
            <article
              className="grid gap-4 rounded-lg border border-[#0b244d]/10 bg-[#fffdf6] p-6 shadow-xl shadow-[#061634]/10 sm:grid-cols-[72px_minmax(0,1fr)]"
              key={step.title}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ffe1a0] to-[#d6a84a] text-lg font-black text-[#061634]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-xl font-black text-[#17213a]">{step.title}</h3>
                <p className="mt-2 text-base leading-7 text-[#697184]">{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function VerificationDetails() {
  return (
    <section className="bg-[linear-gradient(135deg,#020a1c,#061634_54%,#0b244d)] px-5 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-4xl">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
            Business verification details
          </p>
          <h2 className="bg-gradient-to-r from-[#fff8e6] via-[#ffe1a0] to-[#d6a84a] bg-clip-text font-serif text-4xl font-bold leading-none tracking-[0] text-transparent md:text-6xl">
            Public details match the showroom identity
          </h2>
          <p className="mt-5 max-w-3xl text-base font-medium leading-8 text-white">
            These details are intentionally visible on the website so customers
            and platform reviewers can confirm the business name, address,
            contact information and website purpose without confusion.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {verificationDetails.map(([label, value]) => (
            <article
              className="rounded-lg border border-[#ffe1a0]/25 bg-white/[0.075] p-6 shadow-xl shadow-black/20"
              key={label}
            >
              <span className="mb-3 block text-sm font-black uppercase text-[#f1ca75]">
                {label}
              </span>
              <p className="m-0 text-lg font-bold leading-7 text-white">{value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Policies() {
  return (
    <section className="bg-[#fff8ea] px-5 py-16 md:px-10 md:py-24 lg:px-16" id="policies">
      <div className="mx-auto mb-12 max-w-4xl text-center">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#b88624]">
          Approval-ready information
        </p>
        <h2 className="font-serif text-4xl font-bold leading-none tracking-[0] text-[#17213a] md:text-6xl">
          Clear policies and business details for customers
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#697184]">
          Public business identity, support contacts and policy information are
          visible so customers and platform reviewers can verify the showroom
          quickly.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {policies.map((policy) => (
          <article
            className="min-h-[260px] rounded-lg border border-[#0b244d]/10 bg-[#fffdf6] p-6 shadow-xl shadow-[#061634]/10"
            key={policy.title}
          >
            <span className="mb-7 block text-sm font-black uppercase text-[#b88624]">
              {policy.label}
            </span>
            <h3 className="text-lg font-black text-[#17213a]">{policy.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[#697184]">{policy.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function AboutStory() {
  const facts = [
    ['Legal name as per GST', business.legalName],
    ['Established', '1993'],
    ['Location', business.address],
    ['Focus', 'Certified jewellery and direct support'],
    ['Purpose', 'Informational showroom website'],
  ]

  return (
    <section className="bg-[#fff8ea] px-5 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#b88624]">
            About the showroom
          </p>
          <h2 className="font-serif text-4xl font-bold leading-none tracking-[0] text-[#17213a] md:text-6xl">
            Built on trust, family occasions and clear service
          </h2>
        </div>
        <div className="grid gap-6">
          <p className="m-0 text-base font-medium leading-8 text-[#5f687d]">
            Shri Vishwakarma Jewellers is a jewellery showroom in Akola serving
            customers since 1993. The showroom focuses on gold, silver, diamond,
            lab grown diamond, polki, gemstone and gifting collections with
            in-person guidance for selection, certification, custom orders and
            after-sale support.
          </p>
          <p className="m-0 text-base font-medium leading-8 text-[#5f687d]">
            The website is designed to make the business identity clear for
            customers and platform verification: legal name as per GST,
            public address, phone, email, GST number, hours, policies and
            showroom purpose are all listed openly.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div className="rounded-lg border border-[#0b244d]/10 bg-[#fffdf6] p-5 shadow-xl shadow-[#061634]/10" key={label}>
                <span className="block text-xs font-black uppercase tracking-[0.14em] text-[#b88624]">
                  {label}
                </span>
                <strong className="mt-2 block text-lg font-black text-[#17213a]">{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      className="grid gap-5 bg-[linear-gradient(135deg,#020a1c,#061634_54%,#0b244d)] px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_420px] lg:px-16"
      id="contact"
    >
      <div className="rounded-lg border border-[#ffe1a0]/30 bg-[#fff8ea] p-7 text-[#17213a] shadow-2xl shadow-black/30 md:p-12">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#9c6a12]">
          Contact
        </p>
        <h2 className="font-serif text-4xl font-bold leading-none tracking-[0] text-[#17213a] md:text-6xl">
          Visit Shri Vishwakarma Jewellers in Akola
        </h2>
        <address className="mt-6 text-base font-medium not-italic leading-8 text-[#45506a]">
          <span className="font-black text-[#17213a]">Legal Name as per GST: {business.legalName}</span>
          <br />
          {business.address}
          <br />
          Phone: <a className="font-black text-[#8a5b0e]" href={`tel:${business.rawPhone}`}>{business.phone}</a>
          <br />
          Email: <a className="break-all font-black text-[#8a5b0e]" href={`mailto:${business.email}`}>{business.email}</a>
          <br />
          Hours: {business.hours}
        </address>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={business.maps}>Google Maps</Button>
          <Button href={business.instagram} variant="light">Instagram</Button>
          <Button href={business.facebook} variant="light">Facebook</Button>
        </div>
      </div>
      <div className="flex flex-col justify-center rounded-lg border border-[#ffe1a0]/30 bg-[#0b244d]/80 p-7 shadow-2xl shadow-black/25 md:p-12">
        <span className="mb-5 text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
          Customer support
        </span>
        <strong className="bg-gradient-to-r from-[#fff8e6] via-[#ffe1a0] to-[#d6a84a] bg-clip-text text-3xl font-black leading-tight text-transparent">
          {supportNumbers.join(' | ')}
        </strong>
        <p className="mt-4 text-base font-medium leading-7 text-white">
          Use these numbers for policy, buyback, repair or showroom support.
        </p>
        <div className="mt-8 rounded-lg border border-[#ffe1a0]/20 bg-[#020a1c]/45 p-5">
          <p className="m-0 text-sm font-bold leading-6 text-[#fff8e6]">
            Meta-ready note: this website shows public business contact details
            and does not claim online checkout, payment collection or automated
            ordering.
          </p>
        </div>
      </div>
    </section>
  )
}

function ContactDetails() {
  const options = [
    ['Call', business.phone, `tel:${business.rawPhone}`],
    ['WhatsApp', 'Message the showroom', `https://wa.me/${business.rawPhone}`],
    ['Email', business.email, `mailto:${business.email}`],
    ['Directions', 'Open Google Maps', business.maps],
  ]

  return (
    <section className="bg-[#fff8ea] px-5 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="mb-12 max-w-4xl">
        <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-[#b88624]">
          Quick actions
        </p>
        <h2 className="font-serif text-4xl font-bold leading-none tracking-[0] text-[#17213a] md:text-6xl">
          Reach the showroom directly
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {options.map(([label, text, href]) => (
          <a
            className="rounded-lg border border-[#0b244d]/10 bg-[#fffdf6] p-6 shadow-xl shadow-[#061634]/10 transition hover:-translate-y-1 hover:border-[#d6a84a]"
            href={href}
            key={label}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <span className="block text-sm font-black uppercase tracking-[0.14em] text-[#b88624]">
              {label}
            </span>
            <strong className="mt-4 block break-words text-lg font-black text-[#17213a]">{text}</strong>
          </a>
        ))}
      </div>
    </section>
  )
}

function ContactPreview() {
  return (
    <section className="bg-[linear-gradient(135deg,#020a1c,#061634_54%,#0b244d)] px-5 py-16 md:px-10 md:py-20 lg:px-16">
      <div className="grid gap-8 rounded-lg border border-[#ffe1a0]/25 bg-white/[0.065] p-7 shadow-2xl shadow-black/20 md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-[#f1ca75]">
            Visit or call
          </p>
          <h2 className="font-serif text-3xl font-bold leading-tight tracking-[0] text-[#fff8e6] md:text-5xl">
            Need showroom details for verification or visit planning?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#fff8e6]/75">
            The contact page lists the address, phone, email, support numbers,
            showroom hours and official social links in one place.
          </p>
        </div>
        <Button href="/contact/">Open contact page</Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[#ffe1a0]/15 bg-[#020a1c] px-5 py-12 md:px-10 lg:px-16">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.85fr_0.85fr_0.85fr]">
        <div>
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt=""
              className="h-16 w-16 object-contain drop-shadow-[0_12px_22px_rgba(214,168,74,0.24)]"
            />
            <div>
              <strong className="block bg-gradient-to-r from-[#fff8e6] via-[#ffe1a0] to-[#d6a84a] bg-clip-text text-xl font-black text-transparent">
                {business.name}
              </strong>
              <span className="text-sm font-bold text-gray-200">
                Jewellery showroom since 1993
              </span>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm font-medium leading-7 text-gray-200">
            Gold, diamond, lab grown diamond, polki, gemstones, silver articles,
            utensils, gift articles and malas at {business.address}.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-[0.14em] text-[#f1ca75]">
            Showroom
          </h3>
          <p className="m-0 text-sm font-medium leading-7 text-gray-200">
            {business.address}
            <br />
            {business.hours}
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-[0.14em] text-[#f1ca75]">
            Contact
          </h3>
          <p className="m-0 text-sm font-medium leading-7 text-gray-200">
            <a className="hover:text-[#ffe1a0]" href={`tel:${business.rawPhone}`}>{business.phone}</a>
            <br />
            <a className="break-all hover:text-[#ffe1a0]" href={`mailto:${business.email}`}>{business.email}</a>
            <br />
            Support: {supportNumbers.join(' | ')}
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-[0.14em] text-[#f1ca75]">
            Links
          </h3>
          <div className="grid gap-2 text-sm font-bold text-gray-200">
            <a className="hover:text-[#ffe1a0]" href="/">Home</a>
            <a className="hover:text-[#ffe1a0]" href="/about/">About</a>
            <a className="hover:text-[#ffe1a0]" href="/contact/">Contact</a>
            <a className="hover:text-[#ffe1a0]" href={business.maps} target="_blank" rel="noreferrer">Google Maps</a>
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t border-[#ffe1a0]/15 pt-6 text-sm font-medium text-gray-200 lg:flex-row lg:items-center lg:justify-between">
        <p className="m-0">Copyright 2026 {business.legalName}. Informational website only.</p>
        <p className="m-0">No online orders, payment collection or checkout on this website.</p>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <TrustBand />
      <Collections />
      <Services />
      <Experience />
      <VerificationDetails />
      <Policies />
      <ContactPreview />
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Shri Vishwakarma Jewellers"
        title="Trusted jewellery service in Akola since 1993"
        text={`A family-focused showroom for certified jewellery, custom work, repair support and direct customer guidance at ${business.address}.`}
        image={imageKitImages.showroom}
        actions={
          <>
            <Button href="/contact/">Contact showroom</Button>
            <Button href="/#collections" variant="secondary">View collections</Button>
          </>
        }
      />
      <AboutStory />
      <Experience />
      <VerificationDetails />
      <Policies />
    </>
  )
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Shri Vishwakarma Jewellers"
        title="Call, message or visit the Akola showroom"
        text="Find the official address, phone number, email, opening hours, support numbers and map link for Shri Vishwakarma Jewellers."
        image={imageKitImages.heroSmallOne}
        actions={
          <>
            <Button href={`tel:${business.rawPhone}`}>Call showroom</Button>
            <Button href={business.maps} variant="secondary">Get directions</Button>
          </>
        }
      />
      <Contact />
      <ContactDetails />
      <VerificationDetails />
    </>
  )
}

function App() {
  const route = getRoute()
  const currentPath = routeMeta[route].path.replace(/\/+$/, '') || '/'

  useEffect(() => {
    updateMeta(routeMeta[route])
  }, [route])

  const Page = {
    home: HomePage,
    about: AboutPage,
    contact: ContactPage,
  }[route]

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
      <div className="min-h-screen bg-[#fff8ea] text-[#17213a]">
        <Header currentPath={currentPath} />
        <main>
          <Page />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
