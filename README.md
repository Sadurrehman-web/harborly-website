# Harborly

The website for **Harborly**, an independent digital development studio. A fast, accessible, fully static marketing site built with Astro.

**Live:** https://harborly-website.vercel.app

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Positioning, capabilities, concept work, process, contact CTA |
| `/about/` | Story, mission and vision, values, what to expect |
| `/services/` | Six services in detail, typical scope, process |
| `/contact/` | Validated enquiry form, configurable demo inbox, FAQs |
| `/404.html` | Custom not-found page |

## Stack

- **Astro 6** — static output, zero client framework
- **Hand-written CSS** design system (tokens, layout, components, responsive rules)
- **Self-hosted fonts** via Fontsource: Bricolage Grotesque (display), Inter (body), Instrument Serif (accents)
- **`@astrojs/sitemap`** for the sitemap
- **Vanilla JS** for the mobile menu, scroll reveals and contact-form validation
- **Original SVG artwork** — hero chart, project posters, about plan, favicon and social card, generated in `tools/`

No analytics, cookies, database, CMS or paid APIs.

## Commands

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
npm run preview  # serve the production build
```

Requires Node 22+.

## Structure

```
public/            static assets: icons, social card, SVGs, robots.txt, manifest
src/
  components/      Header, Footer, Logo, Icon, HeroArt, ProjectCard, SectionHead
  data/site.js     single source of truth for copy, services, projects, FAQs
  layouts/         BaseLayout (SEO, fonts, header/footer, JSON-LD)
  pages/           index, about, services, contact, 404
  scripts/main.js  menu, reveals, form logic
  styles/          global.css design system
tools/             optional Python generators for the SVG/PNG artwork
```

## Contact form

The form validates **name, email, subject and message**, then opens the visitor's email client with a pre-filled message. It does **not** post to a server, store messages, or show a fake success state. Inline errors, focus management and an `aria-live` status are included.

`site.email` is empty by default and no address is shown anywhere until a real inbox exists.

- While `email: ''` and `emailVerified: false` (the current setting), the site displays no address; the form simply opens the visitor's email app.
- Set `site.email` to an inbox that has been **configured and tested**, and `emailVerified: true`, in `src/data/site.js`. That is the only place to change it — the contact page, footer, mobile menu and structured data update automatically.

## Content notes

- Aperture, Northline, Sable & Co. and Meridian are **self-initiated concept projects**, shown to illustrate the design and development approach. Every card is labelled **Concept project**, and the work section states they are not client commissions.
- No client names, testimonials, reviews, team size, seniority, founding date or performance statistics are claimed.
- The site presents an independent digital development studio; no personal name is used anywhere.

## Deployment

Static build, ready for Vercel:

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** 22

If the final domain changes, update `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt`.

## Artwork

`tools/gen_assets.py` and `tools/gen_icons.py` regenerate the SVG posters, favicon and PNG app icons. They are optional and not part of the site build.