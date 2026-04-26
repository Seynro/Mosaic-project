# Mosaic — Tokenized Real Estate for the Caucasus & Türkiye

A high-fidelity marketing website for Mosaic, a VARA-regulated real estate tokenization platform. Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/mosaic-website)

---

## Stack

- **Next.js 14** with App Router
- **TypeScript**
- **Tailwind CSS** with custom design tokens (navy / terracotta / pearl)
- **Framer Motion** — parallax hero, scroll-reveal animations, count-up stats
- **next/font** — Playfair Display (headings) + DM Sans (body) + JetBrains Mono (labels)

## Sections

1. **Hero** — Full-viewport, parallax background, dual CTAs
2. **How It Works** — 3-step horizontal flow
3. **Featured Properties** — 3 property cards with progress bars and hover lift
4. **Why Mosaic** — 4 trust pillars
5. **Market Stats Band** — Animated count-up numbers on scroll
6. **Investor Types** — 3 audience cards
7. **Roadmap** — 5-year horizontal timeline
8. **FAQ** — Accordion with 8 questions
9. **Footer** — Newsletter form, navigation columns, legal disclaimer

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

## Deploy to Vercel

1. Push the project to a GitHub repository
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**

No environment variables required.

## Design System

| Token | Hex | Role |
|---|---|---|
| Navy | `#0F2942` | Primary background (60–70%) |
| Terracotta | `#D97757` | Accent, CTAs, highlights (~25%) |
| Pearl | `#F4EFE6` | Light surfaces (~10%) |
| Pearl Warm | `#EFE7D8` | Section alternates |
| Navy Deep | `#0A1E33` | Footer background |

Fonts: **Playfair Display** (serif headings) / **DM Sans** (body) / **JetBrains Mono** (labels, eyebrows)

## Adding Real Photography

Replace the CSS gradient placeholders in `globals.css` with real Unsplash URLs. In `Properties.tsx`, swap the `.property-img` div with `next/image`:

```tsx
import Image from 'next/image'

// Replace .property-img div with:
<div className="property-img-wrapper" style={{ position: 'relative', height: 280 }}>
  <Image
    src="https://images.unsplash.com/photo-YOUR_ID"
    alt="Sea Breeze Residences, Baku"
    fill
    style={{ objectFit: 'cover' }}
    sizes="(max-width: 768px) 100vw, 33vw"
  />
</div>
```

## Content

All copy, property data, FAQ, stats, and roadmap milestones live in [`lib/content.ts`](lib/content.ts). Edit that file to update any content without touching components.
