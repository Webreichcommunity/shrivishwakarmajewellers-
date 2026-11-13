import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { getBlogBySlug } from './content/blogs/index.js'
import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import AnnouncementBar from './components/layout/AnnouncementBar.jsx'
import SiteIntro from './components/layout/SiteIntro.jsx'
import AboutPage from './pages/AboutPage.jsx'
import AnnouncementsPage from './pages/AnnouncementsPage.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import CollectionsPage from './pages/CollectionsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import GoldRatePage from './pages/GoldRatePage.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import {
  getArticleSchema,
  getBreadcrumbSchema,
  localBusinessSchema,
} from './utils/schema.js'
import {
  applyRouteMeta,
  getRoute,
  getRouteMeta,
} from './utils/routing.js'
import { shouldShowSiteIntro } from './utils/introState.js'

const pages = {
  home: HomePage,
  about: AboutPage,
  collections: CollectionsPage,
  blog: BlogPage,
  announcements: AnnouncementsPage,
  goldRate: GoldRatePage,
  contact: ContactPage,
  notFound: NotFoundPage,
}

function StructuredData({ route, meta }) {
  const currentArticle =
    route.name === 'article' ? getBlogBySlug(route.slug) : null
  const breadcrumbSchema = getBreadcrumbSchema(route, meta)
  const articleSchema = getArticleSchema(currentArticle)

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
      {articleSchema && (
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      )}
    </>
  )
}

export default function App() {
  const route = useMemo(() => getRoute(), [])
  const meta = useMemo(() => getRouteMeta(route), [route])
  const [showIntro, setShowIntro] = useState(shouldShowSiteIntro)
  const finishIntro = useCallback(() => setShowIntro(false), [])

  useEffect(() => {
    applyRouteMeta(meta)
    window.scrollTo(0, 0)
  }, [meta])

  const Page = pages[route.name]

  return (
    <>
      <StructuredData route={route} meta={meta} />
      <AnimatePresence mode="wait">
        {showIntro && <SiteIntro key="site-intro" onComplete={finishIntro} />}
      </AnimatePresence>
      <div className="min-h-screen min-w-[320px] overflow-x-clip bg-[#ece5e0] text-[#441e0b] antialiased selection:bg-[#441e0b] selection:text-white">
        <div className="sticky inset-x-0 top-0 z-50">
          <AnnouncementBar />
          <Header path={window.location.pathname} />
        </div>
        <main>
          {route.name === 'article' ? (
            <ArticlePage slug={route.slug} />
          ) : (
            <Page />
          )}
        </main>
        <Footer />
      </div>
    </>
  )
}
