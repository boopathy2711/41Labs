# 41Labs

## Run
Node 22. `npm install`, then `npm run dev`. `npm run build` writes the static site to `out/`.
Commit the generated `package-lock.json`.

## Edit content (all in src/content)
| Change | File |
|---|---|
| Name, taglines, headline, WhatsApp, email, socials, response time, CTAs, menu | site.ts |
| Services | services.ts |
| Packages, prices, limits, hosting | pricing.ts |
| Story, values, why us, process | about.ts |
| Privacy, terms | legal.ts |

Logo: `src/components/Logo.tsx`. Browser icon: `src/app/icon.svg`. Colours: `src/app/globals.css` (logo and icon have their own). 3D hero image: `public/hero.webp`. Photos and technology logos: `src/content/images.ts`.

## Cloudflare Pages
1. Push to a GitHub repository.
2. Cloudflare: Workers & Pages > Create > Pages > Connect to Git.
3. Preset: Next.js (Static HTML Export). Build command: `npm run build`. Output directory: `out`. Root: `/`. Variable: `NODE_VERSION=22`.
4. Deploy, check the pages.dev address, then add 41labs.in under Custom domains.

## Before launch
- Set WhatsApp number, email, response time, custom starting price.
- Finalise bracketed terms; have the legal pages reviewed.
