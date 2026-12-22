# Jack — 3D Creator: Architecture

## Overview

A single-page, fully static marketing site for a fictional 3D creator named Jack. There is no backend, database, authentication, or runtime API. All imagery is loaded directly from external CDNs (CloudFront, figma.site, images.higgs.ai) as specified in the brief. The only font is Kanit, loaded from Google Fonts (weights 300–900).

## Stack

| Concern | Choice |
| --- | --- |
| UI | React 18.3.1 + TypeScript 5 (strict) |
| Build | Vite 6 (`vite build` → `dist/`), `tsc --noEmit` type check before build |
| Styling | Tailwind CSS 3.4 (mobile-first, default breakpoints sm 640 / md 768 / lg 1024) + `clamp()` fluid type |
| Animation | Framer Motion 12 (`motion.create`, `whileInView`, `useScroll`, `useTransform`) |
| Icons | lucide-react 0.344 |
| Package manager | pnpm 11 (pinned in `packageManager`, `allowBuilds.esbuild: true`) |

## Project structure

```
index.html                 # title "Jack -- 3D Creator", Kanit <link>, #0C0C0C base
app.config.ts              # platform logoUrl -> ./assets/images/icon.png
public/
  manus-routes.json        # "/" -> Jack — 3D Creator
  assets/images/icon.png   # favicon / project logo (portrait crop)
src/
  main.tsx                 # React root + index.css
  App.tsx                  # overflowX: clip wrapper, section order, #contact anchor
  index.css                # reset, #0C0C0C backgrounds, Kanit, .hero-heading gradient
  data/content.ts          # marquee (21), projects (3), services (5), decor image URLs
  components/
    FadeIn.tsx             # whileInView fade/translate wrapper, dynamic tag via motion.create
    Magnet.tsx             # mouse-follow magnetic hover (padding, magnetStrength)
    AnimatedText.tsx       # per-character scroll-driven opacity 0.2 -> 1
    ContactButton.tsx      # gradient pill CTA
    LiveProjectButton.tsx  # outlined ghost pill
  sections/
    HeroSection.tsx        # nav, giant gradient h1, magnetic portrait, bottom bar
    MarqueeSection.tsx     # two tripled rows translated by page scroll offset
    AboutSection.tsx       # 4 corner 3D decor images, heading, AnimatedText, CTA
    ServicesSection.tsx    # white rounded panel, 5 numbered rows
    ProjectsSection.tsx    # 3 sticky cards scaling down via shared scrollYProgress
```

## Runtime and serving

- Dev server: `pnpm install --frozen-lockfile && pnpm run dev` → Vite on `0.0.0.0:3000` (strict port, `allowedHosts: true` for Preview proxying).
- Static publish: `build` = `pnpm install --frozen-lockfile && pnpm run build`, `outputDirectory` = `dist`.
- No frame-blocking headers are emitted.

## Behavioural notes

- Framer Motion writes inline `transform` values; elements that also need static centering (`-translate-x-1/2`, `-translate-y-1/2`) keep those Tailwind classes on a non-motion positioning wrapper so the animation never overrides the centering.
- The marquee offset is `(scrollY - sectionTop + innerHeight) * 0.3`; row 1 renders `translateX(offset - 200)`, row 2 renders `translateX(-(offset - 200))`, both with `willChange: 'transform'` and a passive scroll listener.
- Project cards: `targetScale = 1 - (total - 1 - index) * 0.03`, `scale = useTransform(progress, [index/total, 1], [1, targetScale])`, each sticky inside an `h-[85vh]` wrapper, offset `top: index * 28px`.
- AnimatedText splits words into inline-block groups so words never break mid-way, while each character still animates individually (invisible placeholder + absolute animated span).
- ContactButton and the nav "Contact" link scroll to the `#contact` anchor at the page end; nav "Price" points at the services list.

## Design

**Design Movement** — Dark gallery / editorial brutalism with cinematic 3D accents: oversized gradient type treated like a print masthead, framed by a near-black void.

**Core Principles**
1. Type as architecture: a single black-weight display face scaled to near-viewport width carries each section.
2. Monochrome restraint broken only by one iridescent accent (the CTA).
3. Depth through stacking and layering — magnetic portrait over type, cards stacking into a deck.
4. Motion is scroll-driven and calm; nothing moves without the user's input.

**Color Philosophy** — `#0C0C0C` is a gallery-black that makes imagery glow; `#D7E2EA` is a cool frost-white for legible, airy text; the `#646973 → #BBCCD7` vertical gradient fakes light falling on display type. The white services panel is the one "lightbox" moment, a hard tonal cut that separates intro from craft. The purple→magenta→amber CTA gradient is the single warm signal in the page.

**Layout Paradigm** — Full-bleed horizontal bands; asymmetric bottoms (copy left, CTA right) with a centered figure; sticky stacked cards instead of a grid.

**Signature Elements** — The gradient display heading; the circular-revealed portrait; pill buttons with heavy radii echoing the 40–60px section corners.

**Interaction Philosophy** — Subtle magnetism (portrait follows the cursor), opacity reveals on scroll, and ghost buttons that glow faintly on hover. Interactions reward attention without demanding it.

**Animation** — Entrances: opacity 0→1 plus 20–80px translates on a `[0.25, 0.1, 0.25, 1]` curve, 0.7s default (0.9s for corner decor), staggered by 0.1s in lists. Scroll-linked: marquee drift (factor 0.3), character opacity reveal, card scale-down (3% per stacked card).

**Typography System** — Single family, Kanit. Display: 900 weight, uppercase, `leading-none`, `tracking-tight`, `clamp(3rem, 12vw, 160px)`. Section numerals: 900, `clamp(3rem, 10vw, 140px)`. Titles: 500 uppercase. Body: 300 light, 0.6 opacity on light panels; 500 medium for the about paragraph.

**Brand Essence** — A cinematic 3D creator portfolio for studios that want to be remembered — bold, tactile, and precise. *Bold · Tactile · Precise*

**Brand Voice** — Confident, lowercase-casual, craft-first. Examples: "a 3d creator driven by crafting striking and unforgettable projects"; "Let's build something incredible together!"

**Wordmark & Logo** — Lowercase "hi, i'm jack" set in Kanit Black with the frost gradient acts as the wordmark; the app icon is a crop of the portrait on gallery-black.

**Signature Brand Color** — Magenta-violet `#B600A8` (from the CTA gradient).
