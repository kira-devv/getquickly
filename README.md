# Quickly – Marketing Landing Page

The marketing landing page for **Quickly**, a local services marketplace. It is a static page that presents the service. It is not the Quickly application, so it has no accounts, booking, payments or backend.

Built with React 19, TypeScript, Vite and plain CSS. Animations use CSS and an IntersectionObserver, with no animation library.

## Run it

```bash
npm install
npm run dev       # development server
npm run build     # type-check (tsc -b) + production build into dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

`dist/` is plain static files, so you can host it on Netlify, Vercel, GitHub Pages, or any web server.

## Before going live: edit `src/config/site.ts`

| Setting | Now | Change to |
|---|---|---|
| `contactEmail` | `ahmedalaoui@getquickly.app` (placeholder) | Quickly's real address |
| `getStartedHref` | `#services` (scrolls to services) | Your app or waitlist URL, when one exists |
| `becomeProviderHref` | empty, so it opens an email to `contactEmail` | A provider sign-up form URL |
| `social` | Each network's home page | Quickly's real profiles |

The Privacy Policy and Terms of Service links open a short "being finalized" notice (in `components/Footer.tsx`). Replace it with the real documents before launch.

## Structure

```
src/
  App.tsx                  section order, matching the reference design
  config/site.ts           links and contact settings (see above)
  data/content.ts          all page copy: nav, service categories, steps, benefits
  index.css                colors, shadows, buttons, entrance animations, reduced-motion support
  fonts.css                self-hosted Outfit, Plus Jakarta Sans and Caveat (Latin)
  hooks/useScrollEffects   sticky-nav shadow, active nav link, scroll reveal
  components/
    Navbar  HeroSection  CategoriesSection  HowItWorks
    WhyChooseUs  WhyIllustration  ProviderSection  CallToAction  Footer
    Logo  Sparkle
  assets/                  WebP images taken from the reference design
```

## Interactions (landing-page only)

- **Navigation:** smooth-scroll anchor links. The current section is highlighted, and the nav gets a shadow once you scroll.
- **Mobile menu:** a hamburger button opens it. It closes when you pick a link, press Esc, or resize to desktop width.
