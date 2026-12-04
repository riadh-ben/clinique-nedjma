---
name: Clinique Nedjma Design System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#464650'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#777681'
  outline-variant: '#c7c5d1'
  surface-tint: '#545999'
  primary: '#06094c'
  on-primary: '#ffffff'
  primary-container: '#1e2260'
  on-primary-container: '#878bcf'
  inverse-primary: '#bfc2ff'
  secondary: '#7a5900'
  on-secondary: '#ffffff'
  secondary-container: '#febb06'
  on-secondary-container: '#6b4d00'
  tertiary: '#340003'
  on-tertiary: '#ffffff'
  tertiary-container: '#5b000b'
  on-tertiary-container: '#ff5355'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bfc2ff'
  on-primary-fixed: '#0e1252'
  on-primary-fixed-variant: '#3c417f'
  secondary-fixed: '#ffdea3'
  secondary-fixed-dim: '#febb06'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4200'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3af'
  on-tertiary-fixed: '#410005'
  on-tertiary-fixed-variant: '#930018'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system establishes a clinical yet warm digital environment for a premier private hospital founded in 1982. The visual identity bridges heritage, institutional trust, and state-of-the-art modern healthcare delivery. 

The aesthetic is grounded in a **Clean, Humane Medical** philosophy:
- **Atmosphere:** Reassuring, authoritative, pristine, and accessible. It dispels medical anxiety through generous whitespace, open typographic scale, and soft tonal layering.
- **Audience:** Patients, families seeking emergency or specialized care, medical tourists, and referring physicians seeking rapid consultation and reliable clinical services.
- **Core Principles:**
  - *Clarity Over Decoration:* Information density is strictly regulated; high-stress actions (emergencies, admissions, appointments) are immediate and unambiguous.
  - *Institutional Dignity:* Anchored by the deep midnight blue of the heritage crest, balanced with vibrant gold accents for primary pathways and distinct clinical red for triage.
  - *Hygienic Precision:* Pristine surfaces, controlled borders, and soft blue-tinted shadows evoke an immaculate, modern clinical campus.

## Colors

The color palette directly honors the clinic’s founding insignia while delivering strict WCAG AAA / AA accessibility standards across light surfaces.

### Palette Architecture
- **Primary / Structural (`#1E2260` - Deep Midnight Blue):** The bedrock of the interface. Derived from the logo’s crescent moon, it is deployed for navigation headers, structural frames, dark contextual footer sections, and authoritative headings (H1, H2, H3).
- **Secondary / Action Accent (`#FBB900` - Golden Star Yellow):** Derived from the emblem’s star and wordmark. Reserved for key transactional touchpoints: primary booking CTAs ("Prendre Rendez-vous"), high-value feature highlights, and active navigation indicators. All text placed upon this background must strictly render in `#1E2260` for maximum contrast and legibility.
- **Tertiary / Emergency Accent (`#D90429` - Clean Medical Red):** A dedicated triage color strictly isolated for 24/7 urgent care indicators, immediate telephone dispatch links, and critical alerts. It must never be used for standard marketing or generic validation to preserve its immediate psychological urgency.
- **Neutrals & Surfaces:**
  - **Clinical Canvas (`#FFFFFF`):** High-clarity white for cards, primary viewports, and modal interiors.
  - **Slate Mist (`#F8FAFC`):** Soft, cool alternating background fill to delineate functional sections without harsh dividers.
  - **Structural Border (`#E2E8F0`):** Subtle grey for precise separation lines, input boundaries, and card strokes.
  - **Body Copy (`#334155` / Slate 700):** Ergonomic reading charcoal ensuring high legibility without the harshness of pure black.
  - **Muted Text (`#64748B` / Slate 500):** Used for metadata, helper text, and secondary timestamps.

## Typography

The typographic hierarchy balances modern medical precision with empathetic human communication:
- **Headings & Display (`Plus Jakarta Sans`):** Selected for its geometric structure, gentle terminal curves, and crisp corporate presence. Semi-Bold (600) and Bold (700) weights provide structure, anchoring hospital departments, doctor profiles, and service summaries.
- **Body & Longform Reading (`Source Sans 3`):** An exceptionally legible humanist workhorse designed for clear comprehension under all conditions. Regular (400) and Medium (500) weights ensure patient instructions, medical records, and diagnostic descriptions remain effortless to read.
- **Labels & Microcopy (`Plus Jakarta Sans`):** Rendered with slight positive tracking to ensure instant legibility across status indicators, pill tabs, and form field anchors.

## Layout & Spacing

The layout model prioritizes visual hygiene, intuitive scanning, and patient focus.

### Grid & Composition
- **Desktop (≥ 1024px):** 12-column responsive fluid grid bounded by a max container width of `1280px`. Gutter spacing is set at `1.5rem` (24px) with canvas margins of `3rem` (48px).
- **Tablet (768px – 1023px):** 8-column grid with `1.5rem` gutters and `2rem` outer margins. Multi-column department directories reflow into 2-column card structures.
- **Mobile (< 768px):** 4-column layout with `1rem` (16px) gutters and `1.25rem` (20px) margins. Sticky triage and booking bars anchor to the bottom safe area.

### Sectional Cadence
Alternating backgrounds define content flow:
- Hero, key specialty showcases, and primary forms rest on pure `#FFFFFF`.
- Supporting statistics, doctor schedules, and clinical service carousels occupy `#F8FAFC` bands to naturally segment data without hard visual breaks.

## Elevation & Depth

Visual depth is achieved through ambient, cool-tinted shadow layering rather than stark drop shadows, reinforcing an immaculate clinical standard:

- **Flat Surface (Level 0):** Pure `#FFFFFF` and `#F8FAFC` canvases with `#E2E8F0` border demarcation.
- **Card Ambient (Level 1):** `box-shadow: 0 4px 20px rgba(30, 34, 96, 0.06);` paired with a 1px solid stroke of `#E2E8F0`. This anchors doctor bios, consultation cards, and test directories with an ultra-soft lift.
- **Elevated Hover / Flyout (Level 2):** `box-shadow: 0 10px 30px rgba(30, 34, 96, 0.10);` with subtle translateY(-2px) transitions for interactive selection cards and quick-booking panels.
- **Overlay & Modal (Level 3):** `box-shadow: 0 20px 48px rgba(30, 34, 96, 0.16);` paired with a backdrop blur of `8px` over `rgba(30, 34, 96, 0.40)` for emergency scheduling overlays and diagnostic booking dialogues.

## Shapes

The geometric personality balances clinical rigor with reassuring softness:
- **Cards & Content Surfaces:** Constructed with a standard `12px` (`0.75rem`) border-radius. This softens medical interfaces without feeling casual or toy-like.
- **Buttons & Interactive Controls:** Standard form controls and action buttons share the cohesive `8px` to `12px` radius.
- **Pills & Status Badges:** Fully rounded (`9999px`) radii are applied exclusively to status tags (e.g., "Disponible", "Urgences 24/7", "Conventionné") to establish immediate differentiation from rectangular interactive cards.

## Components

### Buttons
- **Primary CTA ("Prendre Rendez-vous"):**
  - Background: `#FBB900` (Golden Star Yellow)
  - Label: `#1E2260` (Deep Midnight Blue), `label-lg`, Semi-Bold
  - Hover: `#E5A800`, active scale `0.98`
  - Padding: `0.75rem 1.5rem`, Border Radius: `8px`
- **Secondary Action:**
  - Border: 1.5px solid `#1E2260`
  - Background: Transparent (Hover: `rgba(30, 34, 96, 0.04)`)
  - Label: `#1E2260`
- **Emergency Button / Urgent Callout:**
  - Background: `#D90429` (Clean Medical Red)
  - Label: `#FFFFFF`, Bold
  - Icon: Left-aligned pulse dot or emergency telephone glyph
  - Hover: `#C00424`

### Cards
- **Doctor / Department Cards:**
  - Background: `#FFFFFF`
  - Border: 1px solid `#E2E8F0`
  - Radius: `12px`
  - Shadow: Level 1 (`0 4px 20px rgba(30, 34, 96, 0.06)`)
  - Padding: `1.5rem`
  - Hover: Level 2 elevation, border color shifts to `rgba(30, 34, 96, 0.15)`

### Emergency Contact Pill
- Dedicated persistent component for hospital header and mobile footer.
- Structure: Rounded pill (`9999px`), subtle `#D90429` border or solid red container with white text and live pulsating radar dot indicator.

### Input Fields & Selects
- Height: `48px`
- Border: `1px solid #E2E8F0`, Radius: `8px`
- Typography: `body-md` in `#1E2260`
- Focus State: Border color `#1E2260`, box shadow `0 0 0 3px rgba(30, 34, 96, 0.12)`
- Error State: Border color `#D90429`, helper text in `#D90429`

### Chips & Badges
- **Status Indicator (Available / En Service):** Light mint/blue background (`#F0F9FF`), `#1E2260` text, pill radius.
- **Accreditation / Specialty Badge:** Slate mist (`#F8FAFC`) with subtle `#E2E8F0` border, `11px` bold uppercase text.