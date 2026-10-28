import { blog1 } from './blog1.jsx'
import { blog2 } from './blog2.jsx'
import { blog3 } from './blog3.jsx'

export const blogs = [blog1, blog2, blog3]

export const getBlogBySlug = (slug) => blogs.find((blog) => blog.slug === slug)
