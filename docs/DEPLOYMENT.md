# Deployment and Testing Guide

## Prerequisites

- Node.js 20 or newer
- npm

## Install

```bash
npm install
```

## Run Locally

Development mode:

```bash
npm run dev
```

Production preview:

```bash
npm run build
npm run start
```

For a stable Cypress target on port 3001:

```bash
npm run start:test
```

## Validation Commands

```bash
npm run build
npm run test:ci
CYPRESS_BASE_URL=http://localhost:3001 npx cypress run --browser electron
```

## GitHub / Vercel Notes

The repository is ready for commit and push to GitHub.

For Vercel deployment:

1. Connect the GitHub repository to Vercel.
2. Use the default Next.js build settings.
3. Ensure `public/logo_innoprotium.jpg` is included in the repository.
4. Confirm environment-independent metadata and static content render correctly.

## Known Considerations

- The local dev server can show Next dev overlay noise in this environment, but production build and stable preview work correctly.
- The Cypress smoke test is configured against the stable preview server rather than the dev overlay.
