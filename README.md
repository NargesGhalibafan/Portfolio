# Narges Ghalibafan Portfolio

Premium multilingual portfolio website for Narges Ghalibafan, built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and next-intl.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- next-intl
- English, Persian, and Arabic
- RTL support for Persian and Arabic

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/en`.

For production:

```bash
npm run build
npm run start
```

## Content Architecture

All portfolio content is stored in TypeScript data files under `src/data`. Text fields that need translation use this shape:

```ts
title: {
  en: "English text",
  fa: "متن فارسی",
  ar: "النص العربي"
}
```

Shared interfaces live in `src/types/index.ts`.

## Add a Case Study

Edit `src/data/case-studies.ts` and add a new object to `caseStudies`.

Required fields include:

- `slug`
- `title`
- `category`
- `description`
- `overview`
- `problem`
- `role`
- `responsibilities`
- `uxProcess`
- `informationArchitecture`
- `designSystem`
- `keyUxDecisions`
- `outcome`
- `skills`
- `images`
- `desktopScreenshots`
- `mobileScreenshots`
- `logo`
- `tags`

The dynamic page is generated automatically at:

```text
/{locale}/case-studies/{slug}
```

Place real assets in `public/images/case-studies/{slug}/`. The included SVG files are placeholders and can be replaced with PNG, JPG, or WebP screenshots.

## Add a Logo

Edit `src/data/logos.ts` and add a new object to `logos`.

Each logo supports:

- `image`
- `brandName`
- `industry`
- `concept`
- `colorPalette`
- `tags`

Place logo assets in `public/images/logos/`.

## Add Brochure, Flyer, or Social Items

Edit `src/data/print-designs.ts` and add a new object to `printDesigns`.

Each item supports:

- `title`
- `type`
- `image`
- `description`
- `tags`

Place assets in `public/images/print-designs/`.

## Add Translations

Static UI labels live in:

- `src/messages/en.json`
- `src/messages/fa.json`
- `src/messages/ar.json`

Data-driven content translations live directly in the TypeScript files in `src/data`.

## Key Files

- `src/app/[locale]/page.tsx` - localized homepage
- `src/app/[locale]/case-studies/[slug]/page.tsx` - dynamic case study page
- `src/components/sections` - homepage sections
- `src/components/mockups` - CSS MacBook and iPhone frames
- `src/components/motion` - Framer Motion primitives
- `src/i18n/routing.ts` - locale and direction settings
