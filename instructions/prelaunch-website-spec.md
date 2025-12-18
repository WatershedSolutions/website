# Watershed

> **The climate adaptation marketplace for cities.**  
> Match your climate risks with proven infrastructure solutions, vendors, and peer cities — in weeks, not years.

---

## Global Layout & UX Principles

- **Single-page prelaunch site** (with anchored navigation)
- **Top sticky nav** with CTA, smooth-scroll to sections
- **Background:** dark, slightly desaturated gradient (deep navy → slate) with soft grain texture; subtle animated blobs to suggest “watersheds / flows of data”
- **Primary accent:** electric teal  
- **Secondary accent:** warm amber (for risk/alerts)
- **Typography:** 
  - Heading: geometric sans (e.g. Space Grotesk / Satoshi)
  - Body: neutral sans (e.g. Inter)
- **Interaction pattern:**  
  - Soft ease-out transitions, 200–300ms  
  - On-scroll reveal (fade + 20–40px upward motion)  
  - Hover = subtle scale (1.02) and shadow, never janky parallax
- **Primary goal:** capture segmented waitlist (Cities & Public Agencies / Solution Providers / Partners & Investors)

Sections:

1. Hero
2. The Problem
3. The Watershed Platform
4. For Cities & Public Agencies
5. For Solution Providers
6. Product Preview (Screens)
7. How It Works (Flow)
8. Early Partners & Credibility
9. Join the Early Access
10. Footer

---

## 1. Hero Section

### Layout

- **Full viewport height** (min-height: 90vh)
- **Left column (60%)**: headline, subcopy, CTAs, trust / micro-badges.
- **Right column (40%)**: looping 4K background video in a rounded-rectangle frame with a subtle glassmorphism overlay and animated data overlays (mocked in front-end).

### Copy

**Eyebrow:**  
`FOR CITIES FACING CLIMATE RISK`

**H1:**  
`Turn climate risk into a roadmap for resilient infrastructure.`

**Subcopy:**  
`Watershed is an AI-powered marketplace that matches your city’s climate challenges with proven adaptation projects, vetted solution providers, and real data from peer cities — before you issue the RFP.`

**Primary CTA (button):**  
`Join the early access`

**Secondary CTA (ghost button):**  
`Download 1-page overview`  

Small text under CTAs:  
`For climate teams in cities, regions, and national agencies.`

**Micro-trust line:**  
`Built with climate adaptation experts, infrastructure providers, and city leaders.`

### Interactions & Animations

- On load: 
  - Headline slides up + fades in (250ms).  
  - Subcopy and CTAs staggered (80ms each).
- Hero background video:  
  - Plays on loop, **muted**, with a dark overlay gradient (top → bottom) to keep text legible.
- Hover on primary CTA:  
  - Slight scale (1.03), background gradient shifts slightly toward teal.
- Sticky nav shrinks slightly on scroll, adds light blur background.

### Suggested Hero Video (4K B-roll)

Use a 10–20s loop of **aerial shots of resilient urban infrastructure**: flood barriers, green roofs, coastal defenses, stormwater channels, etc.

Good starting points (all with 4K options):

- Pexels – Climate adaptation / resilience infrastructure 4K videos:  
  - `https://www.pexels.com/search/videos/climate%20adaptation%20infrastructure/` :contentReference[oaicite:0]{index=0}  
- Pixabay – Climate change 4K stock videos:  
  - `https://pixabay.com/videos/search/climate%20change/` :contentReference[oaicite:1]{index=1}  

Pick clips that show:
- Aerial view of flood defenses / river barriers
- Green roofs and parks integrated into dense city fabric
- Stormwater channels and retention basins near residential areas

---

## 2. The Problem Section

### Layout

- Background: slightly darker band, full-width.
- 3–4 **problem cards** in a responsive grid (2x2 on desktop, stacked on mobile).
- Each card: icon + short title + 2–3 lines of copy.

### Copy

**Section label:**  
`THE STATUS QUO`

**H2:**  
`Cities are under pressure — but flying blind.`

**Card 1 – Knowledge gap**  
**Title:** `Fragmented knowledge`  
**Body:**  
`Climate officers know the risks but not the full landscape of solutions, what’s proven, or who has done it before.`

**Card 2 – Procurement friction**  
**Title:** `Slow and painful procurement`  
**Body:**  
`Finding qualified vendors, drafting technical RFPs, and aligning legal, finance, and engineering can take 12–24 months before shovels hit the ground.`

**Card 3 – High stakes, high uncertainty**  
**Title:** `High cost of getting it wrong`  
**Body:**  
`Climate adaptation projects are capital-intensive, politically visible, and hard to reverse — which increases risk aversion and delays.`

**Card 4 – Mismatched timing for providers (optional)**  
**Title:** `Solutions can’t find the right city`  
**Body:**  
`Infrastructure providers waste months chasing generic leads instead of talking to cities with a clear, funded climate mandate.`

### Interactions

- Cards fade-in/stagger on scroll.
- Hover: card lifts slightly, outline glows in teal; icon animates (simple scale or small movement).

---

## 3. The Watershed Platform (Core Value Prop)

### Layout

- Lightened band (but still dark UI), centered content.
- 3-step horizontal layout with icons and connecting gradients/arrows.

### Copy

**Eyebrow:**  
`THE WATERSHED PLATFORM`

**H2:**  
`From climate challenge to funded project pipeline.`

**Step 1 – Profile**  
**Title:** `1. Profile your climate risks`  
**Body:**  
`Capture your city’s climate hazards, vulnerable assets, and time horizon in a structured way — with templates aligned to global resilience frameworks.`

**Step 2 – Match**  
**Title:** `2. Match with proven solutions & providers`  
**Body:**  
`Watershed’s AI engine surfaces project blueprints, peer city case studies, and vetted vendors that match your context, constraints, and budget range.`

**Step 3 – Act**  
**Title:** `3. Move faster on funding & procurement`  
**Body:**  
`Turn matches into structured briefs, RFP-ready scopes, and funding-aligned project pipelines to accelerate internal approvals.`

### Interactions

- As the user scrolls into view, steps animate left → right with connecting line drawing in.
- On hover, each step slightly brightens and shows a one-line tooltip:
  - e.g. `“Example: Urban heat risk in a 200k-population coastal city.”`

---

## 4. For Cities & Public Agencies

### Layout

- Split section with a **toggle** at the top: `Cities & Public Agencies` / `Solution Providers`
- When `Cities & Public Agencies` is active:
  - Left: feature bullets
  - Right: vertical list of mini “use-case cards”

### Copy

**Eyebrow:**  
`FOR CITIES & PUBLIC AGENCIES`

**H2:**  
`A climate adaptation copilot for your infrastructure pipeline.`

**Feature bullets (left):**

- `Structured climate challenge profiling, aligned to adaptation standards.`
- `Discovery of proven adaptation projects from peer cities worldwide.`
- `Vendor matching across engineering firms, tech providers, and operators.`
- `Funding and grant signal integration (where available).`
- `RFP scaffolds and scope templates for faster procurement.`

**Use-case cards (right):**

- **Urban heat & drought:**  
  `Identify combinations of green infrastructure, water reuse, and shading solutions tested in similar climates.`

- **Flooding & stormwater:**  
  `Compare nature-based solutions and grey infrastructure, side-by-side with capex/opex ranges and maintenance demands.`

- **Coastal & riverine risk:**  
  `Explore case studies of surge barriers, levees, wetlands, and managed retreat policies across different jurisdictions.`

### Interactions

- Toggle animates with sliding pill.
- Use-case cards slide horizontally on desktop (scroll snap), vertically on mobile.

---

## 5. For Solution Providers

### Layout

- Same section, toggle switched to `Solution Providers`.
- Left: feature bullets.
- Right: mini cards describing benefits.

### Copy

**Eyebrow:**  
`FOR SOLUTION PROVIDERS`

**H2:**  
`Meet cities that are actively planning and funding climate projects.`

**Feature bullets (left):**

- `Access to cities with clear climate challenges and mandates.`
- `Structured briefs instead of cold, generic RFPs.`
- `Visibility alongside complementary solution partners, not just competitors.`
- `Insight into funding windows and timing to prioritize your pipeline.`

**Mini cards (right):**

- **Signal-based discovery:**  
  `See when a city’s climate challenge, planning cycle, and funding signals align with your deployment sweet spot.`

- **Smarter qualification:**  
  `Focus BD resources on cities that actually match your technical and commercial profile.`

---

## 6. Product Preview (Screens)

### Layout

- Dark band with three device mockups (desktop app + tablet + mobile), slight perspective.
- Each mockup corresponds to a tab: `City Profile`, `Solution Matches`, `Project Pipeline`.

### Copy

**Eyebrow:**  
`PRODUCT PREVIEW`

**H2:**  
`A single view of your climate challenges, options, and partners.`

**Tabs:**

1. **City Profile**  
   `Summarize hazards, assets, and vulnerabilities in one structured, shareable view.`

2. **Solution Matches**  
   `Browse adaptation playbooks, case studies, and vendors ranked by fit to your context.`

3. **Project Pipeline**  
   `Convert ideas into a prioritized list of projects with indicative budgets and timelines.`

*(Add small “Not final UI. Subject to change.” note below.)*

### Interactions & Animations

- Tabs switch with a 250ms crossfade; the active mockup gently scales up.
- On scroll into view, mockups slide up with slight stagger.

### Suggested Screenshot/Mockup Imagery

Use static 4K or high-resolution images in the device frames. For background imagery behind the mockups (light, low-opacity):

- Pexels – Climate resilience / resilient infrastructure photos:  
  - `https://www.pexels.com/search/climate%20resilience/`  
  - `https://www.pexels.com/search/resilient%20infrastructure/` :contentReference[oaicite:2]{index=2}  
- Unsplash – Climate resilience / adaptation:  
  - `https://unsplash.com/s/photos/climate-resilience` :contentReference[oaicite:3]{index=3}  

Pick images that show:
- Aerial views of green roofs, retention basins, or coastal defenses.
- Cityscapes with integrated green infrastructure and water.

---

## 7. How It Works (Flow Section)

### Layout

- Vertical timeline / flow with 4 steps.
- Small icons and a vertical gradient line connecting them.

### Copy

**Eyebrow:**  
`HOW IT WORKS`

**H2:**  
`From first conversation to pilot projects.`

**Step 1 – Onboarding call**  
`We work with your climate and infrastructure teams to structure your top climate challenges and constraints.`

**Step 2 – Discovery & matching**  
`Watershed surfaces comparable projects, solution archetypes, and providers tailored to your risk, timeframe, and governance context.`

**Step 3 – Shortlist & internal alignment**  
`We help you translate matches into concrete options your finance, legal, and engineering teams can evaluate.`

**Step 4 – Pilot & scale**  
`Move from pilots to repeatable, fundable project pipelines that are easier to justify and replicate.`

### Interactions

- As user scrolls, each step “lights up” and the vertical line animates downwards.
- On hover, each step reveals a tiny note: `Typical timeline: X–Y weeks` (you can refine once you have real data).

---

## 8. Early Partners & Credibility

### Layout

- Simple centered section with logo row and social proof quotes.
- If you don’t have logos yet, use placeholders labeled `City Partner`, `Climate Lab`, `University`, etc.

### Copy

**Eyebrow:**  
`BUILT WITH PRACTITIONERS`

**H2:**  
`Designed with city teams, infrastructure providers, and climate researchers.`

**Subcopy:**  
`Watershed is developed in close collaboration with climate adaptation experts, infrastructure operators, and public-sector innovation teams across multiple regions.`

**Quote card example:**

> “We struggle to keep track of who’s doing what globally. Watershed could save us months of research on every major project.”  
> — *Head of Climate Resilience, mid-sized European city* (name withheld)

*(You can swap this for real quotes once you have them.)*

### Interactions

- Logos go from grayscale → color on hover.
- Quotes fade in on scroll.

---

## 9. Join the Early Access (Waitlist Form)

### Layout

- High-contrast, focused band near the bottom.
- Left: concise pitch.  
- Right: multi-step email form (or inline Typeform-like experience).

### Copy

**Eyebrow:**  
`EARLY ACCESS`

**H2:**  
`Be among the first cities and providers on Watershed.`

**Subcopy:**  
`We’re onboarding a limited number of cities, regional agencies, and solution providers to co-design the platform and shape the first wave of projects.`

**Form fields (Step 1):**

1. `I am a…` *(radio buttons)*  
   - `City / public agency`  
   - `Solution provider / engineering firm`  
   - `Investor / funder / partner`

2. **Email**  
   `Work email`

3. **Organization**  
   `City / organization name`

4. **Region**  
   `Dropdown (Africa, Asia-Pacific, Europe, Latin America, North America, Middle East, Other)`

5. **What’s your top climate challenge in the next 3–5 years?** *(optional short textarea)*

**CTA button:**  
`Request early access`

**Post-submit confirmation text:**  
`Thanks — you’re on the list. We’ll be in touch as we open up new cities, providers, and partners.`

### Interactions

- Consider a **two-step form**:
  - Step 1: “I am a…” + email.
  - Step 2: org, region, challenge.
- Use subtle progress indicator: `Step 1 of 2`.
- On submit, show inline success state with no page reload.

---

## 10. Footer

### Layout

- Darkest band, small text.
- Left: logo + one-line mission.  
- Middle: quick links.  
- Right: contact + social.

### Copy

**Mission blurb:**  
`Watershed helps cities and governments match climate risks with proven adaptation infrastructure, solutions, and partners.`

**Links:**

- `About`
- `Contact`
- `Privacy`
- `Terms`

**Contact line:**  
`Contact: hello@[yourdomain].io`

---

## Global Motion & Micro-interactions

- **Scroll-based animation:**  
  - Use an intersection observer; animate sections only once when they enter viewport. Keep movement small and timings consistent.
- **Nav behavior:**  
  - Nav background is transparent at top, becomes slightly opaque and blurred after 50–100px scroll.
  - Active section link underlined (scrollspy).
- **Buttons:**  
  - Use keyframes for a very subtle “breathing” gradient for primary CTAs every ~6–8 seconds.
- **Accessibility:**  
  - Provide “Reduce motion” support (respect `prefers-reduced-motion` and disable large animations).
  - Maintain high contrast in text over background and video.

---

## Media Library Suggestions (Videos & Photos)

You’ll likely want a small curated internal library of 6–10 clips and 10–20 photos you can reuse across the hero, background textures, and case-study cards.

### Video Themes

1. **Coastal & flood defenses**
   - Aerial shots of storm surge barriers, sea walls, levees.
2. **Urban green infrastructure**
   - Green roofs, tree-lined boulevards, retention ponds near housing.
3. **Data & monitoring**
   - Timelapses of cities at night with subtle data overlays (you can add overlays in post).
4. **Community-scale resilience**
   - Residential areas with visible drainage, resilient housing, or elevated structures.

**Source starting points (4K-focused):**

- Pexels 4K climate adaptation / resilience videos  
  - `https://www.pexels.com/search/videos/climate%20adaptation%20infrastructure/`  
  - `https://www.pexels.com/search/videos/climate%20resilience%20infrastructure/` :contentReference[oaicite:4]{index=4}  
- Pexels flood defenses / water management  
  - `https://www.pexels.com/search/videos/flood%20defense/` :contentReference[oaicite:5]{index=5}  
- Pixabay climate change 4K footage  
  - `https://pixabay.com/videos/search/climate%20change/` :contentReference[oaicite:6]{index=6}  

### Photo Themes

1. **Macro city resilience**
   - Mixed green & grey infrastructure; not disaster porn, but “preparedness”.
2. **Human scale**
   - Maintenance workers, planners, and citizens around resilient infrastructure.
3. **Nature-based solutions**
   - Wetlands, mangroves, rain gardens integrated into urban fabric.

**Source starting points (high-resolution / 4K+):**

- Pexels climate resilience / resilient infrastructure photos  
  - `https://www.pexels.com/search/climate%20resilience/`  
  - `https://www.pexels.com/search/climate%20resilience%20infrastructure/` :contentReference[oaicite:7]{index=7}  
- Unsplash climate resilience images  
  - `https://unsplash.com/s/photos/climate-resilience` :contentReference[oaicite:8]{index=8}  
- Pexels infrastructure resilience photos  
  - `https://www.pexels.com/search/infrastructure%20resilience/` :contentReference[oaicite:9]{index=9}  

Use consistent color grading (slight cool shift with teal accents) across media to keep the site cohesive.

---

## Implementation Notes (Dev-facing)

- Wrap each section in an `id` to support nav anchors:
  - `#hero`, `#problem`, `#platform`, `#cities`, `#providers`, `#product`, `#flow`, `#partners`, `#waitlist`
- Preload one **primary hero video** and one **fallback hero image** for performance.
- Use `poster` attribute on `<video>` and lazy-load additional media further down the page.
- Keep **all copy in a JSON or i18n file** so marketing can iterate without touching code.

---

Here’s a tight “v1 design system” you can actually hand to a designer/front-end dev and ship.

---

## 0. Brand Positioning (so design isn’t arbitrary)

**Watershed =**
Serious enough for city CFOs and procurement.
Hopeful enough for climate people.
Technical enough for infra vendors.

So the brand should feel:

* **Confident, not loud** – no neon green “save the planet!!!”
* **Infrastructure-adjacent** – grids, flows, topo lines, network motifs
* **Calm and dark** – “mission control” dashboard, not marketing fluff

Keywords: **resilient, grounded, analytical, connected, pragmatic.**

---

## 1. Core Colour System

### 1.1 Brand Palette (Dark-first UI)

I’d define these as tokens (names, not just hex).

**Neutrals (base / text):**

* `--color-bg` `#05070B` – main page background (almost-black navy)
* `--color-bg-elevated` `#0D1117` – cards, nav, modals
* `--color-surface-soft` `#141B24` – second-level surfaces
* `--color-border-subtle` `#222B36`
* `--color-border-strong` `#2F3A45`
* `--color-text-primary` `#F5F7FA`
* `--color-text-secondary` `#A7B3C4`
* `--color-text-muted` `#6B7481`
* `--color-divider` `#1D2630`

These keep everything in a dark, slightly blue-tinted world.

**Brand / accent colours:**

* `--color-accent` `#21C1AE` – primary teal (buttons, links, active states)

* `--color-accent-soft` `rgba(33, 193, 174, 0.16)` – background for chips, highlights

* `--color-accent-strong` `#19A18E` – hover / pressed state

* `--color-warm` `#F5A623` – warm amber for risk, “climate signal” elements

* `--color-warm-soft` `rgba(245, 166, 35, 0.16)`

**Semantic colours:**

* `--color-success` `#3DD68C`

* `--color-success-soft` `rgba(61, 214, 140, 0.16)`

* `--color-warning` `#F5A623` (same as warm)

* `--color-warning-soft` `rgba(245, 166, 35, 0.16)`

* `--color-danger` `#FF5C5C`

* `--color-danger-soft` `rgba(255, 92, 92, 0.16)`

* `--color-info` `#4CA3FF`

* `--color-info-soft` `rgba(76, 163, 255, 0.16)`

**Overlays:**

* `--color-overlay-soft` `rgba(0, 0, 0, 0.24)`
* `--color-overlay-strong` `rgba(0, 0, 0, 0.48)`

---

### 1.2 Gradients

Use very sparingly, mainly for **primary CTA** and subtle background beams:

* `--gradient-primary`:
  `linear-gradient(135deg, #21C1AE 0%, #4CA3FF 40%, #F5A623 100%)` (used in 1–2 places max)
* `--gradient-hero-orb`:
  `radial-gradient(circle at 20% 0%, rgba(33,193,174,0.4) 0, transparent 50%), radial-gradient(circle at 80% 100%, rgba(245,166,35,0.18) 0, transparent 50%)`

Don’t turn the site into a gradient explosion. Dark, mostly flat; gradients as accent.

---

## 2. Typography System

### 2.1 Font Choices

**Display / headings:**

* Primary: **Space Grotesk** (Google Font)
* Fallback stack: `Space Grotesk, system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif`

**Body / UI text:**

* Primary: **Inter**
* Fallback stack: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif`

**Monospace (if needed for data/IDs):**

* `IBM Plex Mono, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`

### 2.2 Type Scale (Desktop)

Use a simple modular scale so devs can implement as tokens:

| Token        | Example        | Size / Weight      | Usage                        |
| ------------ | -------------- | ------------------ | ---------------------------- |
| `display-xl` | H1 hero        | 48–56px / 1.1 line | Hero only                    |
| `display-lg` | H2             | 36px / 1.15        | Section titles               |
| `heading-md` | H3             | 24px / 1.25        | Card titles, sub-sections    |
| `heading-sm` | H4             | 20px / 1.25        | Subheadings, pill labels     |
| `body-lg`    | Main body      | 18px / 1.6         | Hero subcopy, important body |
| `body-md`    | Default body   | 16px / 1.6         | Most copy                    |
| `body-sm`    | Secondary text | 14px / 1.5         | Labels, meta                 |
| `caption`    | Tiny captions  | 12px / 1.4         | Helper text, legal           |

**Weights:**

* Headings: `600` (semi-bold) or `500` for subheads
* Body: `400`
* Emphasis: `500` (not bold; keep it subtle)

### 2.3 Text Style Guidelines

* Headings in **Space Grotesk**, tight tracking (-0.01em) for display sizes.
* Body in **Inter**, neutral tracking (0 or 0.01em).
* Avoid centered paragraphs except in hero / short quotes.
* Max line length: ~70–80 chars on desktop.

---

## 3. Layout, Spacing & Radius

### 3.1 Spacing Scale (4/8 system)

Use a simple 4px base, mostly 8px increments:

* `space-1` = 4px
* `space-2` = 8px
* `space-3` = 12px
* `space-4` = 16px
* `space-5` = 24px
* `space-6` = 32px
* `space-7` = 40px
* `space-8` = 48px
* `space-9` = 64px
* `space-10` = 80px

Rules of thumb:

* Card padding: `space-5` (24px) desktop, `space-4` (16px) mobile.
* Section vertical padding: `space-9`–`space-10` desktop, `space-6` mobile.
* Grid gutter: `space-5`.

### 3.2 Radii

* `radius-xs`: 4px – chips, tags
* `radius-sm`: 8px – small buttons
* `radius-md`: 12px – cards, inputs
* `radius-lg`: 20px – larger hero frames, screenshots
* `radius-pill`: 999px – pills, toggles, CTAs

Don’t mix random radii – stick to these tokens.

### 3.3 Shadows / Elevation

Keep it very soft and almost invisible; dark UIs shouldn’t look floaty.

* `elevation-0`: none
* `elevation-1`: `0 8px 24px rgba(0,0,0,0.35)` + subtle border `--color-border-subtle`
* `elevation-2`: `0 16px 40px rgba(0,0,0,0.5)` (for nav, modals, hero video card)

Also consider a faint inner border on elevated surfaces:

```css
.card {
  background: var(--color-bg-elevated);
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.04);
  box-shadow: 0 12px 40px rgba(0,0,0,0.55);
}
```

---

## 4. Components (Visual Guidelines)

### 4.1 Buttons

**Primary button (teal, filled):**

* BG: `--color-accent`
* Text: `--color-bg` (so it pops)
* Border: none or 1px `rgba(0,0,0,0.4)`
* Radius: `radius-pill`
* Padding: 12px 20–24px
* Font: `body-md`, `500`

Hover:

* BG: `--color-accent-strong`
* Slight scale: `1.02`
* Box-shadow `elevation-1`

Active:

* BG: darken accent by ~10%
* Scale back to `1.0`

**Secondary button (ghost):**

* BG: transparent
* Border: `1px solid var(--color-border-strong)`
* Text: `--color-text-primary`
* Hover: border switches to `--color-accent`, BG to `rgba(33,193,174,0.08)`

**Tertiary / text button:**

* No border, text with underline on hover
* Colour: `--color-accent`

### 4.2 Cards

Use this for “Problem cards”, “Use cases”, etc.:

```css
.card {
  background: var(--color-surface-soft);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-subtle);
  padding: 24px;
  transition: transform 180ms ease-out, box-shadow 180ms ease-out, border-color 180ms ease-out;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.6);
  border-color: rgba(33,193,174,0.5);
}
```

Icon in a small circle:

* Icon container: 32–40px circle
* BG: `--color-accent-soft` or `--color-warm-soft`
* Icon: line icon in `--color-accent` or `--color-warm`

### 4.3 Chips & Toggles

**Chips (e.g., challenge tags):**

* Radius: `radius-pill`
* BG: `--color-accent-soft`
* Text: `--color-accent`
* Minimal padding: `6px 12px`
* Use for: “Urban heat”, “Coastal flooding”, etc.

**Segmented toggle (Cities / Providers):**

* Outer: pill with `--color-surface-soft` and `border: 1px solid var(--color-border-subtle)`
* Active segment: `--color-accent`, text `--color-bg`
* Inactive: transparent, text `--color-text-secondary`
* Animated pill sliding under active segment (200ms ease-out)

### 4.4 Form Fields

Minimal, focus style, no heavy borders.

```css
.input {
  width: 100%;
  background: #05070B;
  border-radius: 10px;
  border: 1px solid var(--color-border-strong);
  padding: 10px 12px;
  color: var(--color-text-primary);
  font-size: 14px;
}

.input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: 0 0 0 1px rgba(33,193,174,0.45);
}
```

Labels: `body-sm` in `--color-text-secondary`.

Helper or error text:

* Error: `--color-danger` on `body-sm`
* Success (rare): `--color-success`

---

## 5. Visual Motifs & Illustration Style

### 5.1 Motifs

To reinforce “Watershed” and “matching” without cheesy stock:

* **Contour / topo lines** as faint, low-opacity background textures.
* **Flow lines / network edges** connecting nodes (cities ↔ solutions).
* **Grid overlays** under hero video or behind product mockups.

Implementation:

* SVG patterns with very low opacity (`0.08`–`0.12`).
* Subtle movement (e.g., drift left-right 5–10px in 20s loop) if you want micro-motion.

### 5.2 Icon Style

* Line icons, 1.5px stroke, slightly rounded corners.
* Consistent set (Phosphor Icons, Lucide, or custom).
* Colour:

  * Default: `--color-text-secondary`
  * Accent states: `--color-accent`

Avoid emoji in primary UI; OK in low-importance text or tooltips.

---

## 6. Motion Principles

You already have the basic scroll/fade spec; let’s formalize:

* **Duration:** 160–260ms for most UI, 300–400ms for larger transitions
* **Easing:** use the same for almost everything:

  * `cubic-bezier(0.22, 0.61, 0.36, 1)` (ease-out-ish)
* **Distance:** elements slide max 20–24px on entry; anything more looks gimmicky.
* **Stagger:** 50–70ms between siblings in a group.

Respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 7. Logo Direction (High-level)

You don’t need a perfect logo to prelaunch, but give designers a clear direction:

**Wordmark:**

* “Watershed” set in Space Grotesk, `500` or `600`.
* Slight customisation: maybe tweak the “W” and “A” to echo watershed lines.

**Symbol (optional v1):**

* Abstract “basin” or “network of flows”:

  * Three or four nested, offset contour lines forming a basin shape.
  * Or a simplified “Y-shaped” branching form (like a river network).
* Use only in:

  * Favicon
  * App icon
  * Very compact contexts

Colour use:

* Default on dark background: icon in `--color-accent`, wordmark in `--color-text-primary`.
* On light backgrounds (docs, decks): invert to dark navy wordmark `#051127` and teal accent.

---

## 8. Design Tokens Summary (CSS Example)

You can literally drop this into a `:root` and refine later:

```css
:root {
  /* Neutrals */
  --color-bg: #05070B;
  --color-bg-elevated: #0D1117;
  --color-surface-soft: #141B24;
  --color-border-subtle: #222B36;
  --color-border-strong: #2F3A45;
  --color-divider: #1D2630;

  --color-text-primary: #F5F7FA;
  --color-text-secondary: #A7B3C4;
  --color-text-muted: #6B7481;

  /* Brand */
  --color-accent: #21C1AE;
  --color-accent-strong: #19A18E;
  --color-accent-soft: rgba(33, 193, 174, 0.16);

  --color-warm: #F5A623;
  --color-warm-soft: rgba(245, 166, 35, 0.16);

  /* Semantic */
  --color-success: #3DD68C;
  --color-success-soft: rgba(61, 214, 140, 0.16);
  --color-warning: #F5A623;
  --color-warning-soft: rgba(245, 166, 35, 0.16);
  --color-danger: #FF5C5C;
  --color-danger-soft: rgba(255, 92, 92, 0.16);
  --color-info: #4CA3FF;
  --color-info-soft: rgba(76, 163, 255, 0.16);

  /* Overlays */
  --color-overlay-soft: rgba(0, 0, 0, 0.24);
  --color-overlay-strong: rgba(0, 0, 0, 0.48);

  /* Radius */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-pill: 999px;

  /* Spacing (example) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 40px;
  --space-8: 48px;
  --space-9: 64px;
  --space-10: 80px;

  /* Typography */
  --font-display: "Space Grotesk", system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
  --font-body: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
}
```

---


