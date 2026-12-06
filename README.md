# Huurbaken

Marketing site for **Huurbaken**, a fictional German company that buys rented homes and buildings directly from their owners. The site's one job: an owner leaves their details so Huurbaken can call them back.

> Fictional company, built for a design assessment. Every form is test-only, and nothing leaves the browser.

## The idea

**A sale without the street poster.** A normal sale of a rented building comes with a *TE KOOP* sign, open viewings and vacant possession. The site is built as a street hoarding covered in those listing posters. On load, the open-viewing poster is ripped off the Huurbaken sheet underneath. As you scroll, each "what a listing needs" bill is torn away to show why this sale doesn't need it.

Proof comes from the law, not invented testimonials: *Koop breekt geen huur* (Art. 7:226 BW) and *Kauf bricht nicht Miete* (§ 566 BGB). In both countries a lease passes unchanged to the new owner.

## Brand

### Logo

| File | Use |
| --- | --- |
| `public/brand/logo.svg` | Primary lockup: mark + wordmark, dark ink on light |
| `public/brand/logo-light.svg` | Lockup with a chalk wordmark, for dark backgrounds |
| `public/brand/mark.svg` | Mark only (square) |
| `public/brand/favicon.svg` | Favicon (rounded mark) |

The mark is a red listing poster with a house in chalk. Its bottom-right corner is torn away, showing the black board behind it. The wordmark is Big Shoulders Black, converted to outlines, so the SVGs render the same everywhere without loading fonts.

### Colours

| Name | Hex | Role |
| --- | --- | --- |
| Paste board | `#B9B4AA` | Page ground as rendered (the hoarding) |
| Board base | `#CDC8BE` | Base colour under the board and grain textures |
| Board deep | `#A59F93` | Board shadows |
| Chalk paper | `#ECE8DF` | Main poster sheets, header |
| Chalk 2 | `#E1DCCF` | Form field paper |
| Fibre | `#F5F2EB` | Exposed white rim on torn edges |
| Poster black | `#171615` | Ink, text, footer |
| Ink soft | `#3B3834` | Secondary text |
| Listing red | `#C4321F` | Primary action, *TE KOOP*, emphasis |
| Red deep | `#9F2617` | Error text |
| Faded indigo | `#2F5486` | Law poster, step 3 |
| Wheat paste | `#D9B23C` | Accent sheets, focus ring |

### Typefaces (Google Fonts, served through `next/font`)

| Role | Font |
| --- | --- |
| Display / headlines / buttons | **Big Shoulders** (700–900, condensed) |
| Serif layer (legal maxims, "Not needed") | **Gloock** |
| Body / UI | **Archivo** |
| Bill captions / form labels | **Courier Prime** |

### Materials

- Torn edges are SVG masks (`public/textures/tear-*.svg`) on the paper. A `drop-shadow` on the wrapper follows the torn shape and draws the white paper fibre plus a soft lift.
- Paper grain and the paste-board texture are SVG `feTurbulence` tiles (`public/textures/grain.svg`, `board.svg`).
- Photos are printed in colour with a faint dot screen and paper grain, so they sit in the poster paper.

## Stack

- **Next.js 16** (App Router, Cache Components) + React 19 + TypeScript + Tailwind CSS v4
- **next-intl** for Dutch (default) and English, routed as `/nl/...` and `/en/...`, with a language switch in the header, mobile menu and footer
- **GSAP 3** with `@gsap/react`:
  - **timeline + CustomEase**: the load-time rip ("rip" ease: slow give, fast pull, catch)
  - **ScrollTrigger**: bills torn off once reached, pinned + scrubbed process paste on desktop, batched rule drawing
  - **SplitText**: masked word reveal on the law maxim
  - **gsap.utils**: `random`, `selector`
  - **gsap.matchMedia**: desktop vs. mobile choreography, with `prefers-reduced-motion` respected throughout
- Motion only animates `transform`, `opacity` and `clip-path`. Layers that exist only for motion (the ripped cover, the bills) are added through an `html.motion` class set before first paint. Without JavaScript or with reduced motion, all content is simply visible.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hoarding hero with working lead form · "Not needed" bill wall · three-step process · tenancy law poster · what we buy · FAQ teaser · close |
| `/how-it-works` | Five steps with what each asks of the owner · what tenants notice · what helps us |
| `/about` | Why rented, how we work, who we're for |
| `/faq` | Grouped questions: tenants, the sale, your details |
| `/contact` | Full lead form + what happens next |
| `/privacy` | Demo privacy statement |
| 404 | "This poster has been torn down" |

## Lead form

`components/LeadForm.tsx` has two variants: compact in the hero, full on Contact. Fields: name, email, phone, town, property type (the committed choice draws solid, the others stay dashed), and on Contact also number of units and notes. Validation runs per field with specific messages, focus moves to the first invalid field, and an error summary is announced. On success, a confirmation lifts into place. Nothing is sent anywhere.

## Images

All photos are free to use and appear only as illustrative colour prints (faint dot screen and grain), labelled as such on the page. None of them shows a Huurbaken property.

| File | Where | Source · licence |
| --- | --- | --- |
| `facade.jpg` | About page | Unsplash · Unsplash License |
| `courtyard.jpg` | Law poster (room) | Unsplash · Unsplash License |
| `for-sale-bin.jpg` | "Not needed": a discarded *Te koop* sign | Wikimedia Commons, Gijs Bolmeijer · CC BY-SA 4.0 |
| `doorbell-panel.jpg` | Law poster: "Same names on the bell" | Wikimedia Commons, Usien · CC BY-SA 3.0 |
| `terraced-row.jpg` | What we buy: rented houses | Wikimedia Commons, A. Bakker · CC BY 3.0 |
| `apartment-block.jpg` | Hero building poster; What we buy: apartment buildings | Wikimedia Commons, Gryffindor · Public domain |
| `mixed-use.jpg` | What we buy: mixed-use | Wikimedia Commons, NoRud · CC BY-SA 4.0 |
| `portiekflat.jpg` | What we buy: single apartments | Wikimedia Commons, Sergé Technau (RCE) · CC BY-SA 4.0 |
| `rental-street.jpg` | What we buy: small portfolios | Wikimedia Commons, Picasdre · CC BY-SA 3.0 |

The full credits, with links, are on the About page (`/about#credits`), linked from the footer. The source data lives in `components/photoCredits.ts`, and each JPEG also carries its origin in an embedded comment.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /nl
npm run build && npm start
```

Deploys as a standard Next.js app (e.g. Vercel).
