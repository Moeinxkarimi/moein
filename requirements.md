# Requirements — Jack, 3D Creator portfolio

Source: attached build brief (MkkkmrTAmSdozhMwsVwg-0Sx015wZVu4Rgn3Vc1hNK8.md), confirmed Blueprint.

## Global

- [x] React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, built with Vite.
- [x] Dark theme `#0C0C0C` on `html`, `body`, `#root`, and the main wrapper.
- [x] Font Kanit (Google Fonts, 300–900); family `'Kanit', sans-serif`.
- [x] Page title exactly `Jack -- 3D Creator`.
- [x] Global reset: `box-sizing: border-box`, `margin: 0`, `padding: 0`.
- [x] `.hero-heading` gradient text `linear-gradient(180deg, #646973 0%, #BBCCD7 100%)` with background-clip: text and transparent fill.
- [x] Main wrapper `overflowX: 'clip'`.
- [x] Section order: Hero → Marquee → About → Services → Projects.

## 1. Hero

- [x] `h-screen` flex column, `overflowX: clip`.
- [x] Navbar: About, Price, Projects, Contact; `justify-between`; `#D7E2EA`, font-medium, uppercase, tracking-wider; `text-sm md:text-lg lg:text-[1.4rem]`; `px-6 md:px-10 pt-6 md:pt-8`; hover opacity 70% over 200ms.
- [x] Heading "Hi, i'm jack" with `.hero-heading`, font-black, uppercase, tracking-tight, leading-none, whitespace-nowrap, w-full; `text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]`; `mt-6 sm:mt-4 md:-mt-5`; inside overflow-hidden container.
- [x] Bottom bar justify-between items-end, `pb-7 sm:pb-8 md:pb-10`; left paragraph `#D7E2EA`, font-light, uppercase, tracking-wide, leading-snug, `clamp(0.75rem, 1.4vw, 1.5rem)`, `max-w-[160px] sm:max-w-[220px] md:max-w-[260px]`; right ContactButton.
- [x] Portrait: Magnet (padding 150, strength 3, transitions 0.3s ease-out / 0.6s ease-in-out) wrapping the specified image; centered absolute, z-10; `w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]`; mobile vertically centered, sm+ bottom-0.
- [x] FadeIn delays: nav 0/y -20, heading 0.15/y 40, left text 0.35/y 20, button 0.5/y 20, portrait 0.6/y 30.

## 2. Marquee

- [x] 21 exact image URLs; row 1 = first 11 tripled (moves right), row 2 = remaining 10 tripled (moves left).
- [x] Offset `(scrollY - sectionTop + innerHeight) * 0.3`; row 1 `translateX(offset - 200)`, row 2 `translateX(-(offset - 200))`.
- [x] Tiles 420×270, rounded-2xl, object-cover, lazy; gap-3 between tiles and rows; passive scroll listener; `willChange: transform`.
- [x] Padding `pt-24 sm:pt-32 md:pt-40 pb-10`, background `#0C0C0C`.

## 3. About

- [x] min-h-screen centered, `px-5 sm:px-8 md:px-10 py-20`.
- [x] Four corner decor images (moon TL, object BL, lego TR, group BR) with exact URLs, widths, positions, FadeIn x ±80, delays 0.1 / 0.25 / 0.15 / 0.3, duration 0.9.
- [x] "About me" heading in `.hero-heading`, font-black, uppercase, `clamp(3rem, 12vw, 160px)`, FadeIn delay 0/y 40.
- [x] Character-by-character scroll reveal paragraph (opacity 0.2 → 1, offset `['start 0.8', 'end 0.2']`), `#D7E2EA`, font-medium, centered, leading-relaxed, max-w-[560px], `clamp(1rem, 2vw, 1.35rem)`.
- [x] Gaps: heading↔text `gap-10 sm:gap-14 md:gap-16`; text↔button `gap-16 sm:gap-20 md:gap-24`.

## 4. Services

- [x] White panel with rounded top corners 40/50/60; padding `px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32`.
- [x] "Services" heading `#0C0C0C`, font-black, uppercase, centered, `clamp(3rem, 12vw, 160px)`, `mb-16 sm:mb-20 md:mb-28`.
- [x] 5 numbered services with exact copy; number font-black `clamp(3rem, 10vw, 140px)`; name font-medium uppercase `clamp(1rem, 2.2vw, 2.1rem)`; description font-light `clamp(0.85rem, 1.6vw, 1.25rem)` opacity 0.6; 1px `rgba(12,12,12,0.15)` separators; `py-8 sm:py-10 md:py-12`; staggered FadeIn `i * 0.1`; max-w-5xl centered.

## 5. Projects

- [x] Dark rounded-top section pulled up `-mt-10 sm:-mt-12 md:-mt-14`, z-10.
- [x] "Project" heading, same gradient styling.
- [x] 3 sticky cards (`sticky top-24 md:top-32` inside `h-[85vh]` wrappers), scale `1 - (total - 1 - index) * 0.03` driven by container `useScroll`, offset `top: index * 28px`.
- [x] Card: rounded 40/50/60, `border-2 border-[#D7E2EA]`, bg `#0C0C0C`, `p-4 sm:p-6 md:p-8`.
- [x] Top row: huge number, category, name, Live Project ghost button (rounded-full, border-2 `#D7E2EA`, uppercase, tracking-widest; hover bg `#D7E2EA`/10).
- [x] Bottom row: 40% column with 2 stacked images (`clamp(130px,16vw,230px)`, `clamp(160px,22vw,340px)`), 60% column with 1 tall image; all rounded 40/50/60.
- [x] Project data: 01 Nextlevel Studio (Client), 02 Aura Brand Identity (Personal), 03 Solaris Digital (Client) with exact image URLs.

## Reusable components

- [x] ContactButton: gradient `linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)`, box-shadows `0px 4px 4px rgba(181,1,167,0.25), 4px 4px 12px #7721B1 inset`, white 2px outline offset -3px; white font-medium uppercase tracking-widest; sizes `px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4`, text `text-xs sm:text-sm md:text-base`; label "Contact Me".
- [x] LiveProjectButton: ghost pill as above; label "Live Project".
- [x] FadeIn: whileInView, viewport `{ once: true, margin: "50px", amount: 0 }`, props delay/duration(0.7)/x(0)/y(30), ease `[0.25, 0.1, 0.25, 1]`, `motion.create()` for dynamic tags.
- [x] Magnet: cursor tracking divided by strength; active within padding of edges; smooth in/out transitions; `willChange: transform`.
- [x] AnimatedText: per-character opacity tied to paragraph scroll progress.

## Delivery constraints

- [x] Mobile-first responsive scaling from mobile to ultra-wide.
- [x] Fully static site; no server, database or auth.
