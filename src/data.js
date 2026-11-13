export const business = {
  name: 'Shri Vishwakarma Jewellers',
  legalName: 'SHRI VISHWAKARMA JEWELLERS',
  founded: '1993',
  goldPhone: '+91 73851 92299',
  goldRawPhone: '917385192299',
  silverPhone: '+91 70207 54007',
  silverRawPhone: '917020754007',
  email: 'support@shrivishwakarmajewellers.in',
  address: '421, Opposite Municipal Corporation, Mahatma Gandhi Road, Akola, Maharashtra 444001',
  hours: 'Open daily, 10:00 AM–8:00 PM',
  maps: 'https://maps.app.goo.gl/3ga19sLVtGfBjeSQ9',
  instagram: 'https://www.instagram.com/vishwakarmajewellers_akola/',
  facebook: 'https://www.facebook.com/vishwakarmajewellersakola/',
}

export const siteUrl = 'https://shrivishwakarmajewellers.in'
export const goldRateUrl = 'https://goldrate.webreich.in/shrivishwakarmajewellers'

const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`

export const images = {
  hero: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_7b937Edtl.png',
  heroDetail: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_toltwZL1b.png',
  blogHero: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/Heritage%20Craftsmanship%20Editorial%20Still%20Life.png',
  homeHeroInset: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_2neXllt9-.png?updatedAt=1791720512424',
  showroom: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_2neXllt9-.png',
  legacyShowcase: [
    'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_2neXllt9-.png',
    'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image.png?updatedAt=1791720444746',
    'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_omHHkg5Yx.png?updatedAt=1791720529864',
    'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/image_av9R3rfS8g.png',
  ],
  gold: 'https://images.pexels.com/photos/28933799/pexels-photo-28933799.jpeg?auto=compress&cs=tinysrgb&w=1600',
  silver: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%203.54.24%20PM.jpeg?updatedAt=1793775176053',
  gemstone: pexels(11157511),
  diamond: pexels(32988748),
  platinum: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-11%20at%204.07.12%20PM.jpeg',
}

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Our Legacy', href: '/about/' },
  { label: 'Collections', href: '/collections/' },
  { label: 'Articles', href: '/blog/' },
  { label: 'Gold Rate', href: '/gold-rate/' },
]

export const collectionFamilies = [
  {
    id: 'gold', name: 'Gold',
    intro: 'From timeless 22kt traditions to modern 18kt details and meaningful keepsakes.',
    image: images.gold,
    items: [
      { name: 'Gold Coins', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%204.02.42%20PM.jpeg' },
      { name: '18kt Jewellery', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%203.54.27%20PM.jpeg' },
      { name: '22kt Jewellery', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%203.54.28%20PM%20(2).jpeg' },
      { name: 'Gold Frames', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%204.03.17%20PM.jpeg' },
    ],
  },
  {
    id: 'silver', name: 'Silver',
    intro: 'Useful, celebratory and beautifully crafted silver for homes, gifting and personal style.',
    image: images.silver,
    items: [
      { name: 'Silver Coins', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%203.54.25%20PM%20(2).jpeg' },
      { name: 'Silver Utensils', image: pexels(23383959) },
      { name: 'Gift Articles', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%203.56.25%20PM.jpeg' },
      { name: 'Silver Jewellery', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-01%20at%204.24.28%20PM.jpeg' },
    ],
  },
  {
    id: 'gemstones', name: 'Gemstones & Malas',
    intro: 'Colour, symbolism and fine details brought together for personal and ceremonial wear.',
    image: images.gemstone,
    items: [
      { name: 'Gemstone Jewellery', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%203.56.30%20PM.jpeg' },
      { name: 'Malas', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-10-31%20at%204.02.42%20PM%20(1).jpeg?updatedAt=1793774786005' },
    ],
  },
  {
    id: 'diamond', name: 'Diamond',
    intro: 'Refined brilliance for milestones, celebrations and designs made to be remembered.',
    image: images.diamond,
    items: [
      { name: 'Polki', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%204.59.49%20PM.jpeg' },
      { name: 'Real Diamonds', image: pexels(7163729) },
      { name: 'Lab Grown Diamonds', image: pexels(7700270) },
    ],
  },
  {
    id: 'platinum', name: 'Platinum',
    intro: 'Rare, enduring and naturally white platinum jewellery, presented as a focused selection of individual pieces.',
    image: images.platinum,
    galleryOnly: true,
    items: [
      { name: 'Brushed platinum band', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-11%20at%204.07.12%20PM.jpeg' },
      { name: 'Platinum chain', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-11%20at%204.07.12%20PM%20(1).jpeg' },
      { name: 'Diamond-set platinum bands', image: 'https://images.pexels.com/photos/32988536/pexels-photo-32988536.jpeg?auto=compress&cs=tinysrgb&w=1600' },
    ],
  },
]

export const legacy = [
  { era: 'c. 1884 · Ramgad, Rajasthan', name: 'Shoramji Jangid', title: 'Where it all began', text: 'Shoramji Jangid laid the roots of a family legacy built on craftsmanship and hard work. Traditional skill and dedication became the foundation for a multi-generational jewellery journey.' },
  { era: 'A new beginning · Khamgaon', name: 'Keshavramji Jangid', title: 'The courage to begin again', text: 'Leaving Rajasthan for Khamgaon, Maharashtra, Keshavramji began his silver craftsmanship business with limited resources and the support of his wife. He entrusted the work to Jawaharmalji with a belief that still guides the family: a lasting business is built on integrity, not shortcuts.' },
  {
    era: 'The next generation',
    name: 'Jawaharmalji Jangid',
    title: 'Building on trust',
    text: 'Jawaharmalji carried forward Keshavramji’s vision, strengthened the family’s presence in silver craftsmanship, and helped a modest artisan enterprise become an established business for the generation that followed.',
    portraits: [
      { name: 'Jawaharmalji Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%204.48.42%20PM.jpeg' },
    ],
  },
  {
    era: 'The legacy continues',
    name: 'Chiranjilalji Jangid',
    title: 'The torchbearer',
    text: 'Chiranjilalji took responsibility for the family business and continued its growth. Though his journey was cut short, the values and enterprise he inherited lived on through his son, Jagdish Prasad Jangid.',
    portraits: [
      { name: 'Chiranjilalji Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%204.48.57%20PM.jpeg' },
    ],
  },
  {
    era: '1960–1993 · Maharashtra',
    name: 'Chandratan Jangid',
    title: 'Bringing the legacy to Akola',
    text: 'Jagdish Prasad Jangid took over the family silver business at 18 in 1960 as Shri Vishwakarma Silver House. Radheshyam Jangid and Pradeep Jangid began their gold and diamond venture as RC Jangid. In 1993, Chandratan Jangid established Shri Vishwakarma Jewellers in Akola—giving the family tradition a new home and identity.',
    portraits: [
      { name: 'Chandratan Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%205.13.38%20PM.jpeg' },
    ],
  },
  {
    era: 'Growth with purpose',
    name: 'Rajesh, Sunil & Deepak Jangid',
    title: 'Expanding the vision',
    text: 'The brothers carried forward their father’s vision and expanded the business beyond its silver heritage to include gold and diamond jewellery—preserving its founding values while responding to changing tastes and aspirations.',
    portraits: [
      { name: 'Rajesh Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%205.06.46%20PM.jpeg' },
      { name: 'Sunil Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%205.38.05%20PM.jpeg' },
      { name: 'Deepak Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%204.51.19%20PM.jpeg' },
    ],
  },
  {
    era: 'The next chapter',
    name: 'Shubham & Krishna Jangid',
    title: 'Honouring the past, shaping the future',
    text: 'Shubham and Krishna bring fresh perspectives to a legacy built over generations. Guided by trust, purity and integrity, they aim to preserve the traditions that shaped the business while evolving with customer expectations.',
    portraits: [
      { name: 'Shubham Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%204.51.31%20PM.jpeg' },
      { name: 'Krishna Jangid', image: 'https://ik.imagekit.io/pxb2xedlu/shrivishwakarmajewellers/WhatsApp%20Image%202026-11-10%20at%204.52.10%20PM.jpeg' },
    ],
  },
]

export const metaByRoute = {
  home: { title: 'Shri Vishwakarma Jewellers Akola | Gold, Diamond, Silver & Platinum', description: 'Discover Shri Vishwakarma Jewellers in Akola—gold, diamond, silver, platinum, polki, gemstone and gifting collections backed by generations of craftsmanship and trust.', path: '/' },
  about: { title: 'Our Legacy | Shri Vishwakarma Jewellers Akola', description: 'Follow the Jangid family jewellery legacy from Rajasthan in 1884 to Shri Vishwakarma Jewellers in Akola, established in 1993.', path: '/about/' },
  collections: { title: 'Jewellery Collections | Gold, Silver, Diamond & Platinum in Akola', description: 'Explore gold, 18kt, 22kt, silver, diamond, platinum, polki, gemstone, malas, coins, utensils and gift articles at Shri Vishwakarma Jewellers Akola.', path: '/collections/' },
  blog: { title: 'Jewellery Guides & Articles | Shri Vishwakarma Jewellers', description: 'Practical jewellery guides from Shri Vishwakarma Jewellers on gold hallmarks, HUID, diamonds, gifting and thoughtful buying.', path: '/blog/' },
  announcements: { title: 'Announcements | Shri Vishwakarma Jewellers Akola', description: 'View showroom updates, collection previews and sample announcement formats from Shri Vishwakarma Jewellers Akola.', path: '/announcements/' },
  goldRate: { title: 'Today\'s Gold Rate | Shri Vishwakarma Jewellers Akola', description: 'View the latest gold rates from Shri Vishwakarma Jewellers, Akola.', path: '/gold-rate/' },
  contact: { title: 'Contact Shri Vishwakarma Jewellers | Akola Showroom', description: 'Call, WhatsApp or visit Shri Vishwakarma Jewellers opposite Akola Municipal Corporation on Mahatma Gandhi Road. View hours and directions.', path: '/contact/' },
  notFound: { title: 'Page Not Found | Shri Vishwakarma Jewellers', description: 'Return to Shri Vishwakarma Jewellers and explore our collections, legacy and showroom information.', path: '/404/' },
}
