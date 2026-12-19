<div align="center">

# શિવકવચ — Shivkavach
### વીમા અને રોકાણના વિશ્વસનીય ઉકેલ
**Simple, transparent insurance guidance in Gujarati**

![Brand Palette](https://img.shields.io/badge/Brand-Purple%20%7C%20Yellow%20%7C%20Green-%236938F5?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/License-Private-red?style=flat-square)

</div>

---

## About Shivkavach

Shivkavach (શિવકવચ) is a Gujarati-first insurance guidance platform serving individuals, families, and businesses across Gujarat. The website helps visitors understand health, life, motor, home, and business insurance in plain Gujarati — no jargon, no pressure.

> **Brand promise:** તમારા પરિવારની સુરક્ષા અને ભવિષ્યની તૈયારી માટે વિશ્વાસભર્યું માર્ગદર્શન.  
> *Trusted guidance for your family's protection and future readiness.*

**Primary audience:** Gujarati-speaking mobile-first visitors in Gujarat and Gujarati communities across India.

**Brand character:** Trustworthy · Protective · Warm · Energetic · Rooted in Gujarati culture

---

## Visual Identity

The Shivkavach visual language is built on four pillars drawn from the brand artwork:

| Element | Description |
|---|---|
| **Colour** | Royal Purple `#6938F5` dominant field · Accent Yellow `#FFE44D` for CTAs and highlights · Leaf Green `#48B52D` for 3D extrusion · Warm Cream `#FFF5D6` for readable surfaces |
| **Wordmark** | Custom 3D Gujarati *શિવકવચ* — yellow face, green depth extrusion, dark outline, white cloud motifs |
| **Background motif** | Vibrant purple radial sunburst rays with ornamental Gujarati/Indian-inspired floral corner accents |
| **Icons** | Rounded, friendly illustrated icons with consistent purple/yellow/green fills |

Design principle: *festive but professional* — full brand expression on hero and campaign moments; calm cream/white surfaces on forms, disclosures, and policy details.

---

## Features

- **Bilingual (gu / en)** — full Gujarati-first UI with English toggle, powered by a lightweight `LanguageContext`
- **Insurance services section** — six categories: આરોગ્ય · વાહન · જીવન · ઘર · વ્યવસાય · સામાન્ય વીમો
- **Plan finder** — interactive who/goal matrix that recommends the right cover type
- **Educational reels** — swipeable story-style cards explaining insurance concepts in plain Gujarati
- **Process walkthrough** — five-step guide from sharing your need to post-policy claim support
- **Guides section** — in-depth Gujarati explainers on waiting periods, car insurance, and claim filing
- **Mascot Q&A** — animated mascot answering common insurance questions
- **Enquiry form** — short, privacy-safe lead form (name, phone, city, category, consent)
- **Legal modals** — Privacy Policy, Terms, and Disclosures accessible inline
- **PWA-ready** — `manifest.json`, theme colour, apple-touch-icon
- **SEO** — Gujarati meta description, Open Graph, Twitter Card, JSON-LD `LocalBusiness` structured data
- **Sticky mobile CTA bar** — persistent Call / WhatsApp / Get Advice bar on small screens
- **Reduced motion support** — respects `prefers-reduced-motion` via Framer Motion config

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 19 |
| Language | TypeScript 7 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| Animation | Motion (Framer Motion) v12 |
| Fonts | Anek Gujarati · Hind Vadodara · Noto Sans Gujarati (Google Fonts) |
| Icons | Material Symbols Outlined |

---

## Project Structure

```
shivkavach-web/
├── public/
│   ├── assets/
│   │   └── images/          # Brand images (hero, stickers, logo)
│   ├── manifest.json        # PWA manifest
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable primitives (ActionButton, ModalDialog, …)
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PlanFinderSection.tsx
│   │   ├── ProcessAndGuidesSection.tsx
│   │   ├── ReelsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── EnquirySection.tsx
│   │   └── Footer.tsx
│   ├── context/
│   │   └── LanguageContext.tsx   # gu/en language toggle
│   ├── data/
│   │   └── shivkavachData.ts     # All content, contact info, services, guides
│   ├── hooks/
│   │   └── useScrollState.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html               # SEO meta, fonts, JSON-LD structured data
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# 1. Clone the repo
git clone https://github.com/sohum1712/shivkavach-web.git
cd shivkavach-web

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
# → http://localhost:3000
```

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server with HMR on port 3000 |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | TypeScript type check (`tsc --noEmit`) |
| `npm run clean` | Remove `dist/` |

---

## Updating Contact & Social Information

All contact details live in one place:

```
src/data/shivkavachData.ts → CONTACT_INFO
```

```ts
export const CONTACT_INFO = {
  phone:        '+91 81406 98018',
  phoneTel:     '+918140698018',
  whatsappUrl:  'https://wa.me/918140698018',
  instagramUrl: 'https://www.instagram.com/ad_vaghela_1982...',
  linkedinUrl:  'https://www.linkedin.com/in/ashwinvaghela/',
  facebookUrl:  'https://www.facebook.com/share/1cxCh4t9Kx/',
  email:        'advaghela3435@gmail.com',
  emailHref:    'mailto:advaghela3435@gmail.com',
  ...
};
```

The Footer, sticky mobile CTA bar, and JSON-LD structured data in `index.html` all reference this object — update it once and it propagates everywhere.

---

## Content & Localisation

All bilingual content (Gujarati + English) is stored as `{ gu: '...', en: '...' }` objects in `src/data/shivkavachData.ts`. This includes:

- Service titles and descriptions
- Plan finder options and recommendations
- Process steps and guide articles
- Educational reel slides
- Testimonials and mascot Q&A
- Legal sections (Privacy Policy, Terms, Disclosures)

To add or edit content, update this file only — no component edits needed.

---

## Typography

Following the brand guidelines, three Unicode Gujarati webfonts are loaded from Google Fonts:

| Font | Usage |
|---|---|
| **Anek Gujarati** | Display headings and hero titles |
| **Hind Vadodara** | Editorial section headings |
| **Noto Sans Gujarati** | Body copy, forms, navigation, accessibility-safe rendering |

> ⚠️ The original wordmark uses a custom 3D treatment referencing the *Shree-Dev-1294* lettering style. The wordmark is rendered as a React SVG component (`ShivkavachLogo.tsx`) — do not attempt to reproduce it with a browser font.

---

## Colour Tokens (Tailwind)

| Token | HEX | Role |
|---|---|---|
| `royal-purple` | `#6938F5` | Primary brand — hero panels, backgrounds |
| `light-ray-purple` | `#8B68FF` | Radial rays, secondary panels |
| `deep-purple` | `#351078` | Text on light surfaces, footer, borders |
| `accent-yellow` | `#FFE44D` | CTAs, badges, highlights |
| `leaf-green` | `#48B52D` | 3D extrusion, success accents |
| `warm-cream` | `#FFF5D6` | Cards, icon labels, light panels |
| `cloud-white` | `#FFFFFF` | Cloud motifs, text on dark fields |

---

## Brand & Compliance Notes

As an insurance guidance platform, the following rules apply to all published content (from the brand design guidelines):

- <cite index="1-127,1-128">The website must not imply that every product is sold, advised on, or underwritten directly by Shivkavach unless that is accurate. The legal business entity and the role it performs (advisor, agent, broker, corporate agent, distributor, or information publisher) must be clearly identified only after the owner confirms it.</cite>
- <cite index="1-188">Avoid "lowest premium guaranteed", "100% claim approval", or similar absolute promises.</cite>
- <cite index="1-189,1-190">Use only verifiable proof points: actual registration category and number, years of experience, insurer relationships (if disclosure is permitted), service locations, and real customer testimonials with consent. Do not use invented ratings, client counts, awards, or insurer logos.</cite>
- <cite index="1-214,1-215,1-216">Keep enquiry forms short: name, phone, city, insurance category, preferred contact time, and consent checkbox. Collect only information needed for the requested follow-up. Do not request Aadhaar, PAN, bank details, medical records, or identity documents in a general website enquiry form.</cite>
- <cite index="1-131">Have the final pages reviewed by the relevant compliance/legal professional before launch.</cite>

---

## Production Build

```bash
npm run build
# Output: dist/
# JS bundle:  ~511 kB minified / ~147 kB gzip
# CSS bundle: ~74 kB minified / ~12 kB gzip
```

The `dist/` folder is a fully static site. Deploy it to any static host (Netlify, Vercel, Firebase Hosting, Cloudflare Pages, or a plain web server).

---

## Repository

**GitHub:** [https://github.com/sohum1712/shivkavach-web](https://github.com/sohum1712/shivkavach-web)

---

<div align="center">

**શિવકવચ — સાચો વીમા, સાચી યોજના, સુરક્ષિત ભવિષ્ય**  
*Shivkavach — Right Insurance, Right Plan, Secure Future*

</div>
