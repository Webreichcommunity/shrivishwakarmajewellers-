# Shri Vishwakarma Jewellers

Marketing website for Shri Vishwakarma Jewellers, Akola. Built with React, Vite, Tailwind CSS utility classes and Framer Motion. All responsive presentation styling lives in component `className` utilities; there is no custom component stylesheet.

## Local development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Web3Forms contact delivery

Create a local `.env` file from `.env.example` and set the key supplied by Web3Forms:

```text
VITE_WEB3FORMS_ACCESS_KEY=your_access_key
```

Set the same environment variable in the production host before deployment. Without a key, the form intentionally shows the visitor the showroom's email and WhatsApp alternatives instead of pretending the enquiry was sent.

## SEO files

- Page-specific HTML metadata is provided for every public route and article.
- `public/sitemap.xml` lists all crawlable pages.
- `public/robots.txt` points crawlers to the sitemap.
- `JewelryStore`, `BreadcrumbList`, and `Article` structured data are rendered by the app.
