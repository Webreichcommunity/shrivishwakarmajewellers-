import { business, images, siteUrl } from '../data.js'

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'JewelryStore',
  name: business.name,
  legalName: business.legalName,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: images.showroom,
  foundingDate: business.founded,
  telephone: [business.goldPhone, business.silverPhone],
  email: business.email,
  priceRange: '₹₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '421, Opposite Municipal Corporation, Mahatma Gandhi Road',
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

export function getBreadcrumbSchema(route, meta) {
  if (route.name === 'home') return null
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: meta.title.split('|')[0].trim(),
        item: `${siteUrl}${meta.path}`,
      },
    ],
  }
}

export function getArticleSchema(article) {
  if (!article) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: `${siteUrl}/blog/${article.slug}/`,
    author: { '@type': 'Organization', name: business.name },
    publisher: {
      '@type': 'Organization',
      name: business.name,
      logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png` },
    },
  }
}
