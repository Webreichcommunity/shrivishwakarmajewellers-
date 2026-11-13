import { getBlogBySlug } from '../content/blogs/index.js'
import { metaByRoute, siteUrl } from '../data.js'

export function getRoute() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const routes = {
    '/': 'home',
    '/about': 'about',
    '/collections': 'collections',
    '/blog': 'blog',
    '/announcements': 'announcements',
    '/gold-rate': 'goldRate',
    '/contact': 'contact',
  }

  if (routes[pathname]) return { name: routes[pathname] }
  if (pathname.startsWith('/blog/')) {
    return { name: 'article', slug: pathname.split('/').pop() }
  }
  return { name: 'notFound' }
}

export function getRouteMeta(route) {
  if (route.name !== 'article') return metaByRoute[route.name]

  const article = getBlogBySlug(route.slug)
  return article
    ? {
        title: `${article.title} | Shri Vishwakarma Jewellers`,
        description: article.excerpt,
        path: `/blog/${article.slug}/`,
        image: article.image,
      }
    : metaByRoute.notFound
}

export function applyRouteMeta(meta) {
  document.title = meta.title

  const values = {
    'meta[name="description"]': meta.description,
    'meta[property="og:title"]': meta.title,
    'meta[property="og:description"]': meta.description,
    'meta[property="og:url"]': `${siteUrl}${meta.path}`,
    'meta[property="og:image"]': meta.image || `${siteUrl}/logo.png`,
  }

  Object.entries(values).forEach(([selector, value]) => {
    document.querySelector(selector)?.setAttribute('content', value)
  })
  document
    .querySelector('link[rel="canonical"]')
    ?.setAttribute('href', `${siteUrl}${meta.path}`)
}
