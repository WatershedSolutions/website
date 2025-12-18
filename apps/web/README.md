# Watershed - Prelaunch Marketing Website

The climate adaptation marketplace for cities.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
apps/web/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx            # Root layout with fonts
│   └── page.tsx              # Main marketing page
├── components/
│   ├── Navigation.tsx        # Sticky navigation with scrollspy
│   ├── Footer.tsx            # Footer component
│   └── sections/
│       ├── HeroSection.tsx
│       ├── ProblemSection.tsx
│       ├── PlatformSection.tsx
│       ├── CitiesProvidersSection.tsx
│       ├── ProductSection.tsx
│       ├── FlowSection.tsx
│       ├── PartnersSection.tsx
│       └── WaitlistSection.tsx
└── public/                   # Static assets (videos, images)
```

## Design System

The design system is implemented through:

- **Tailwind Config**: Color tokens, spacing, typography scales
- **CSS Variables**: Global design tokens in `app/globals.css`
- **Fonts**: Space Grotesk (headings) and Inter (body)

### Colors

- Primary accent: Teal (`#21C1AE`)
- Secondary accent: Warm amber (`#F5A623`)
- Dark backgrounds with navy tones
- Semantic colors for success, warning, danger, info

### Typography

- Headings: Space Grotesk, 500-600 weight
- Body: Inter, 400 weight
- Scale: 12px to 56px

### Spacing

4px base unit with 8px increments (space-1 through space-10)

### Motion

- Duration: 160-260ms for most interactions
- Easing: `cubic-bezier(0.22, 0.61, 0.36, 1)`
- Respects `prefers-reduced-motion`

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Scroll animations with Intersection Observer
- ✅ Sticky navigation with scrollspy
- ✅ Segmented toggle (Cities/Providers)
- ✅ Tabbed product preview
- ✅ Waitlist form with validation
- ✅ Dark theme with infrastructure aesthetic
- ✅ Accessibility support (reduced motion, semantic HTML)

## Adding Media

### Hero Video

Place your 4K video file in `public/videos/` and update the video element in `components/sections/HeroSection.tsx`:

```tsx
<video
  autoPlay
  loop
  muted
  playsInline
  poster="/videos/hero-poster.jpg"
  className="..."
>
  <source src="/videos/hero-video.mp4" type="video/mp4" />
</video>
```

### Product Screenshots

Add mockup images to `public/images/` and update the ProductSection component.

## Build

```bash
npm run build
```

## Deploy

The site is ready to deploy to Vercel, Netlify, or any Next.js-compatible hosting platform.
