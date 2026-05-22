# InnoProtium P.S.A. Website

Professional single-page and multi-section website for InnoProtium P.S.A., a Polish clean-energy innovation company focused on high-pressure electrolyzer design for green hydrogen production.

## Overview

The site is built as a deploy-ready Next.js 15 App Router application with TypeScript, Tailwind CSS, Framer Motion, and Lucide React. It is optimized for fast loading, accessibility, and B2B technical positioning.

Current sections:

- Hero with logo, tagline, CTA, and technical SVG illustration
- About the Company
- Contact with Rawicz, Poland map embed and form
- Footer with location line

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Jest for unit/smoke tests
- Cypress for browser e2e smoke tests

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the site at:

```text
http://localhost:3000
```

## Build and Validation

Production build:

```bash
npm run build
```

Unit smoke tests:

```bash
npm run test:ci
```

Browser e2e smoke test:

```bash
CYPRESS_BASE_URL=http://localhost:3001 npx cypress run --browser electron
```

For a stable local preview, run:

```bash
npm run start:test
```

## Project Structure

- `app/` - App Router pages, metadata, and global styles
- `components/` - Reusable page sections
- `public/` - Static assets, including the company logo
- `__tests__/` - Jest smoke tests
- `cypress/` - Cypress e2e tests
- `docs/` - Project documentation

## SEO and Accessibility

The site includes:

- SEO metadata with Rawicz, Poland local keywords
- Open Graph metadata
- Schema.org Organization, Product, and LocalBusiness JSON-LD
- Semantic sections and headings
- Skip link and visible focus states
- Mobile-first responsive layouts

## Documentation

- [Project overview](docs/PROJECT.md)
- [Deployment and testing guide](docs/DEPLOYMENT.md)

## Notes

- The official logo asset currently used in the app is `public/logo_innoprotium.jpg`.
- The project is ready for commit and push to GitHub.
