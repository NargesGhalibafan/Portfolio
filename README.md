# Narges Ghalibafan Portfolio

A multilingual UI/UX portfolio built with Next.js, TypeScript, Three.js, and next-intl. English, Persian, and Arabic share the same case-study data and routes. Persian and Arabic use right-to-left layouts.

## Run locally

```bash
npm ci
npm run dev
```

Open [the English homepage](http://localhost:3000/en).

For a production build, run `npm run build` and then `npm run start`.

## Edit a case study

Add or edit a typed case-study file in `src/data/case-studies/` and register it in `src/data/case-studies.ts`. The registry sets the order of the work gallery and the next-project links. Each study has a localized headline and summary, project context, role and scope, and ordered chapters with supporting decisions, media, or deliverables.

The same data generates `/{locale}/case-studies/{slug}` in all three languages. Use `{en, fa, ar}` for localized text. Shared UI labels live in `src/messages/`.

Add logos, brand palettes, print pieces, and social designs to their project's relevant chapter. Each media entry takes the display asset, its dimensions, and localized alt text. Long screenshots can use a cropped preview with an `original` link. Set `download` for accompanying PDFs.

## Edit the project covers

Each study's `art.backdrop` is the cover's studio backdrop. The `cover` asset supplies the actual product screen or logo. Set `art.companion` to add a secondary screen.

## Edit the landing scene

`src/components/portfolio/portfolio-world.tsx` maps native scroll progress to the intro, work, about, and contact sections. `device-scene.ts` animates the laptop hinge, tablet, pencil, and camera. `device-screens.ts` draws the localized sample briefs and supplies the same sketch path to the screen and pencil. The photographic device fallback covers reduced motion and unavailable WebGL.

The device assets live in `public/images/portfolio/hardware/`. The Space Black MacBook Pro M4 scene uses cropped product imagery for the [keyboard deck](https://www.idealo.de/preisvergleich/OffersOfProduct/205028680_-macbook-pro-14-m4-space-schwarz-mw2u3d-a-apple.html) and [lid](https://img.mta.ua/image/data/foto/z183/183357/photos/Apple-MacBook-Pro-14-M4-24GB512GB-48-Space-Black-04.jpg). The iPad is adapted from [Apple’s Space Black iPad Pro AR model](https://www.apple.com/ipad-pro/), with a live canvas bound to the display. The pencil surface and the static iPad photograph come from the [Apple Store](https://www.apple.com/shop/product/mx2d3am/a/apple-pencil-pro) and [Apple Newsroom](https://www.apple.com/newsroom/2024/05/apple-unveils-stunning-new-ipad-pro-with-m4-chip-and-apple-pencil-pro/).

Persian and Arabic use the self-hosted Vazirmatn variable font. Its license is stored in `public/fonts/vazirmatn/OFL.txt`.
