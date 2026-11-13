# Design System Guidelines
All UI components, styles, layouts, colors, and typography in this project MUST strictly follow these design rules:

<!-- तुमचे नवीन डिझाईनचे नियम येथे पेस्ट करा -->
version: alpha
name: Omwhocode
description: |
  Om Kadane's design system embodies a dark, sophisticated minimalism infused
  with neon accents and geometric precision. The visual language is distinctly
  tech-forward yet intimate—a personal portfolio that balances stark
  monochromatic surfaces with carefully placed colour gradients and neon city
  artwork. The aesthetic draws from cyberpunk and brutalist UI traditions, using
  high contrast between near-black backgrounds and pure white text, punctuated
  by glowing accent gradients (lime, rose, orange, cyan) that evoke a digital
  cityscape. Dotted borders, sharp typography hierarchies, and sparse whitespace
  create an air of intentional craft—nothing is accidental. The system
  prioritizes signal over noise, using opacity layers and colour-blocking to
  establish depth without drop shadows. Typography is the primary visual anchor,
  with elegant serif headings contrasting sharply against mono-spaced accents.
source:
  url: "https://omwhocode.com/"
  pagesAnalyzed: 1
  extractedAt: 2026-11-13
  tokensMeasured: true
colors:
  primary: "#FFFFFF"
  canvas: "#0F0E0E"
  surface: "#171717"
  on-primary: "#0F0E0E"
  ink: "#FFFFFF"
  body: "#A1A1A1"
  muted: "#737373"
  hairline: "#272727"
  neutral-1: "#EEEEEE"
typography:
  display:
    fontFamily: "Instrument Serif"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: -1.82px
  heading-xxl:
    fontFamily: "Instrument Serif"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0px
  heading-xl:
    fontFamily: "Instrument Serif"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0px
  heading-lg:
    fontFamily: "Instrument Serif"
    fontSize: 27px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0px
  heading-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0px
  heading-sm:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0px
  heading-xs:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0px
  body-xl:
    fontFamily: "Instrument Serif"
    fontSize: 27px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-sm-strong:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0px
  body-xs:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  nav:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  button:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  caption-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0px
  caption-sm-strong:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0px
  caption-xs:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  code-sm:
    fontFamily: "Geist Mono"
    fontSize: 10px
    fontWeight: 400
    letterSpacing: 0px
  code-sm-uppercase:
    fontFamily: "Geist Mono"
    fontSize: 10px
    fontWeight: 400
    letterSpacing: 0px
    textTransform: uppercase
  code-sm-2:
    fontFamily: "Geist Mono"
    fontSize: 10px
    fontWeight: 400
    letterSpacing: 1px
    textTransform: uppercase
  code-xs:
    fontFamily: "Geist Mono"
    fontSize: 9px
    fontWeight: 400
    letterSpacing: 0.72px
    textTransform: uppercase
rounded:
  none: 0px
  xs: 6px
  sm: 15px
  md: 20px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 28px
  xxxl: 32px
  section: 40px
  band: 60px
borderWidths:
  thin: 1px
elevationStrategy: color-blocking
themes:
  derived: light   # the other theme is the site's measured palette
  light:
    bg: "#FBFBFB"
    surface: "#F1F1F1"
    surfaceRaised: "#E9E9E9"
    text: "#1D1D1D"
    textMuted: "#707070"
    border: "#D8D8D8"
    accent: "#707070"
    accentFg: "#FFFFFF"
    focusRing: "#8F8F8F"
    elevation: shadow
  dark:
    bg: "#0F0E0E"
    surface: "#171717"
    surfaceRaised: "#2A2A2A"
    text: "#FFFFFF"
    textMuted: "#A1A1A1"
    border: "#272727"
    accent: "#FFFFFF"
    accentFg: "#0B0B0C"
    focusRing: "#FFFFFF"
    elevation: "border+surface"
gradients:
  - context: section
    kind: linear
    value: "linear-gradient(90deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0))"
  - context: section
    kind: linear
    value: "linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(163, 230, 53) 50%, rgb(2, 6, 23) 100%)"
  - context: section
    kind: linear
    value: "linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(251, 113, 133) 50%, rgb(2, 6, 23) 100%)"
  - context: section
    kind: linear
    value: "linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(251, 146, 60) 50%, rgb(2, 6, 23) 100%)"
  - context: section
    kind: linear
    value: "linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(56, 189, 248) 50%, rgb(2, 6, 23) 100%)"
components:
  button-primary:
    typography: "{typography.button}"
    textColor: "{colors.body}"
    border: "1px dotted {colors.hairline}"
    height: 30px
    padding: "0px 10px 0px 8px"
    rounded: "{rounded.xs}"
    backgroundColor: "rgba(255, 255, 255, 0.02)"
  button-primary-lg:
    textColor: "{colors.on-primary}"
    height: 44px
    padding: "11px 18px 11px 18px"
    fontSize: 14px
    boxShadow: "rgba(255, 255, 255, 0.06) 0px 4px 14px 0px"
    fontFamily: Inter
    fontWeight: 600
    lineHeight: 1.25
    rounded: 999px
    backgroundColor: "{colors.primary}"
  card:
    typography: "{typography.body-lg}"
    textColor: "{colors.ink}"
    border: "1px dotted {colors.hairline}"
    padding: "18px 18px 18px 18px"
    backgroundColor: "rgba(23, 23, 23, 0.42)"
  card-lg:
    typography: "{typography.body-lg}"
    textColor: "{colors.ink}"
    border: "1px dotted {colors.hairline}"
    padding: "12px 12px 12px 12px"
  navigation:
    typography: "{typography.nav}"
    textColor: "{colors.body}"
    height: 29px
  footer:
    typography: "{typography.body-xs}"
    textColor: "{colors.muted}"
    border: "1px dotted {colors.hairline}"
  link:
    typography: "{typography.body-sm}"
    textColor: "{colors.muted}"
    padding: "5px 8px 5px 8px"
  link-sm:
    typography: "{typography.nav}"
    textColor: "{colors.muted}"
    padding: "4px 0px 4px 0px"
states:
  other-hover:
    target: other
    state: hover
    backgroundColor: "rgba(0, 0, 0, 0.1)"
  card-hover:
    target: card
    state: hover
    textColor: "rgb(251, 107, 35)"
  other-disabled:
    target: other
    state: disabled
    opacity: 0.6
  other-focus:
    target: other
    state: focus
    borderColor: "rgb(34, 197, 94)"
breakpoints:
  - width: 375
    containerWidth: 349
    gridColumns: 5
    navLinksVisible: 0
    menuToggleVisible: true
    headingPx: 41
    bodyPx: 16
    sectionPaddingX: 16
  - width: 768
    containerWidth: 734
    gridColumns: 5
    navLinksVisible: 3
    menuToggleVisible: false
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 8
  - width: 1024
    containerWidth: 806
    gridColumns: 5
    navLinksVisible: 3
    menuToggleVisible: false
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 8
  - width: 1280
    containerWidth: 806
    gridColumns: 5
    navLinksVisible: 3
    menuToggleVisible: false
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 8
  - width: 1440
    containerWidth: 806
    gridColumns: 5
    navLinksVisible: 3
    menuToggleVisible: false
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 8
coverage:
  statesFound: 62
  gradientsFound: 5
  rolesUnassigned: 1
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: false
  semanticRampDeclared: false
---

# Design System Inspired by Om Kadane

## 1. Visual Theme & Atmosphere

Om Kadane's design system embodies a **dark, sophisticated minimalism** infused with neon accents and geometric precision. The visual language is distinctly tech-forward yet intimate—a personal portfolio that balances stark monochromatic surfaces with carefully placed colour gradients and neon city artwork. The aesthetic draws from cyberpunk and brutalist UI traditions, using high contrast between near-black backgrounds and pure white text, punctuated by glowing accent gradients (lime, rose, orange, cyan) that evoke a digital cityscape. Dotted borders, sharp typography hierarchies, and sparse whitespace create an air of intentional craft—nothing is accidental. The system prioritizes **signal over noise**, using opacity layers and colour-blocking to establish depth without drop shadows. Typography is the primary visual anchor, with elegant serif headings contrasting sharply against mono-spaced accents.

**Key Characteristics:**
- Deep charcoal foundation (`{colors.canvas}` — `#0F0E0E`) with near-invisible surface tinting
- Pure white (`{colors.primary}` — `#FFFFFF`) as primary brand accent and heading colour
- Neon gradient overlays (lime, rose, orange, cyan) for hero sections and decorative depth
- Dotted 1px hairline borders (`{colors.hairline}` — `#272727`) for card and component framing
- Serif-forward typography hierarchy (Instrument Serif for display; Inter for body)
- Pill-shaped primary buttons (`{rounded.full}` — `9999px`) contrasting sharp cards (`{rounded.none}` — `0px`)
- Minimal shadow usage; depth achieved through colour blocking and opacity
- Uppercase code typography with tight letterspacing for technical accents

## 2. Color Palette & Roles

### Primary
- **Primary / Brand / Ink** (`{colors.primary}` — `#FFFFFF`): Primary CTA buttons, brand accent, active states, and all primary text including headings. Serves as the dominant text colour across the dark canvas.

### Neutral Scale
- **Canvas** (`{colors.canvas}` — `#0F0E0E`): Default page background and primary surface. Darkest neutral in the system.
- **Surface** (`{colors.surface}` — `#171717`): Card and panel backgrounds. Provides subtle elevation from canvas through colour blocking alone.
- **Body** (`{colors.body}` — `#A1A1A1`): Body copy and primary descriptive text. Mid-tone grey for sustained reading.
- **Muted** (`{colors.muted}` — `#737373`): Captions, secondary text, and de-emphasized content. Recessive grey for hierarchy.
- **Hairline** (`{colors.hairline}` — `#272727`): 1px borders and dividers on cards and components. Nearly imperceptible against canvas.

### Decorative / Unassigned
- **Neutral Accent** (`{colors.neutral-1}` — `#EEEEEE`): No measured role; appears as a decorative highlight or fallback neutral. Avoid assigning semantic meaning without explicit usage patterns.

### Gradient Overlays (Decorative Depth)
The system employs five directional gradients for hero sections and decorative layers, all rendered as `linear-gradient`:
- **Vignette/Fade**: `linear-gradient(90deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0))`
- **Lime Accent Gradient**: `linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(163, 230, 53) 50%, rgb(2, 6, 23) 100%)`
- **Rose Accent Gradient**: `linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(251, 113, 133) 50%, rgb(2, 6, 23) 100%)`
- **Orange Accent Gradient**: `linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(251, 146, 60) 50%, rgb(2, 6, 23) 100%)`
- **Cyan Accent Gradient**: `linear-gradient(to right bottom, rgb(255, 255, 255) 0%, rgb(56, 189, 248) 50%, rgb(2, 6, 23) 100%)`

## 3. Typography Rules

### Font Family

**Primary (Display & Headings):** Instrument Serif (serif) → `Georgia, serif` → fallback system serif stack

**Secondary (Body & UI):** Inter (sans-serif) → `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, sans-serif`

**Tertiary (Code & Technical):** Geist Mono (monospace) → `Courier New, monospace` → fallback system mono stack

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Display / H1 | Instrument Serif | 52px | 400 | 0.98 | -1.82px | Ultra-large hero heading; aggressive negative tracking |
| Heading XXL | Instrument Serif | 34px | 400 | 1.25 | 0px | Large section title |
| Heading XL | Instrument Serif | 30px | 400 | 1 | 0px | Major section heading |
| Heading LG | Instrument Serif | 27px | 400 | 1 | 0px | Mid-level heading |
| Body XL | Instrument Serif | 27px | 400 | 1.25 | 0px | Large body prose, emphasis |
| Heading MD | Inter | 18px | 700 | 1.2 | 0px | Medium heading; bold weight for emphasis |
| Heading SM | Inter | 17px | 400 | 1.3 | 0px | Small section heading |
| Heading XS | Inter | 16px | 400 | 1.3 | 0px | Extra-small heading variant |
| Body LG | Inter | 16px | 400 | 1.5 | 0px | Large body text |
| Button | Inter | 11px | 400 | 1.5 | 0px | Primary call-to-action text |
| Nav Link | Inter | 14px | 400 | 1.5 | 0px | Navigation and menu items |
| Body MD | Inter | 14px | 400 | 1.55 | 0px | Standard body copy; balanced readability |
| Body SM Strong | Inter | 13px | 600 | 1.5 | 0px | Emphasized small text |
| Body SM | Inter | 13px | 400 | 1.5 | 0px | Small body text, less emphasis |
| Caption SM Strong | Inter | 12px | 700 | 1.5 | 0px | Bold caption; strongest emphasis at small scale |
| Caption SM | Inter | 12px | 600 | 1.5 | 0px | Semi-bold caption |
| Body XS | Inter | 12px | 400 | 1.5 | 0px | Extra-small body text |
| Caption XS | Inter | 10px | 400 | 1.5 | 0px | Minimal caption text |
| Code SM Uppercase | Geist Mono | 10px | 400 | — | 0px | Uppercase code; `text-transform: uppercase` |
| Code SM 2 | Geist Mono | 10px | 400 | — | 1px | Uppercase code with loose tracking; `text-transform: uppercase` |
| Code SM | Geist Mono | 10px | 400 | — | 0px | Standard monospace code |
| Code XS | Geist Mono | 9px | 400 | — | 0.72px | Tiny monospace code with tight letterspacing |

### Principles

- **Serif-first hierarchy**: Instrument Serif anchors emotional and visual hierarchy at display and heading scales, conveying craft and intentionality.
- **Negative tracking on large text**: The display role uses `-1.82px` letter-spacing for a compressed, dramatic appearance; this is intentional and defines the brand voice.
- **Mono for technical accents**: Code typography uses Geist Mono with varying letterspacing (0px to 1px) to create visual rhythm and signal code-heavy content.
- **Line-height relationships**: Display roles use tight line-heights (0.98–1); body roles use 1.5 for legibility and breathing room.
- **Weight contrast**: Bodies use 400 (regular); captions and emphasis use 600–700 to create micro-hierarchies without size change.
- **Accessibility via size**: Rather than relying on colour alone, size and weight shifts communicate hierarchy and importance.

## 4. Component Stylings

### Buttons

**Primary Large (Pill CTA)**
- Background: `#FFFFFF` (solid white)
- Text: `#0F0E0E` (`{colors.canvas}`)
- Font: Inter, 14px, weight 600
- Padding: `11px 18px 11px 18px`
- Border Radius: `9999px` (`{rounded.full}`) — pill-shaped
- Border: none
- Box Shadow: `rgba(255, 255, 255, 0.06) 0px 4px 14px 0px` — subtle outer glow
- Width: 144px
- Height: 44px
- Line Height: 1.25 (17.5px)

**Primary Small (Dotted Border)**
- Background: `rgba(255, 255, 255, 0.02)` — near-transparent white wash
- Text: `#A1A1A1` (`{colors.body}`)
- Font: Inter, 11px, weight 400
- Padding: `0px 10px 0px 8px`
- Border: `1px dotted #272727` (`{colors.hairline}`)
- Border Radius: `6px` (`{rounded.xs}`)
- Width: 192px
- Height: 30px
- Line Height: 1.5 (16.5px)
- Hover State: `opacity: 0.9`

### Cards & Containers

**Default Card (Dotted Border)**
- Background: `rgba(23, 23, 23, 0.42)` (`{colors.surface}` with opacity overlay)
- Border: `1px dotted #272727` (`{colors.hairline}`)
- Border Radius: `0px` (`{rounded.none}`) — sharp corners
- Padding: `18px 18px 18px 18px`
- Text: `#FFFFFF` (`{colors.primary}`)
- Font: Inter, 16px, weight 400
- Line Height: 1.5 (24px)
- Width: 377px
- Height: 210px
- Hover State: Text colour shifts to `rgb(251, 107, 35)` (warm orange accent)

**Large Card (Dark Background)**
- Background: `rgba(0, 0, 0, 0)` (transparent)
- Border: `1px dotted #272727` (`{colors.hairline}`)
- Border Radius: `0px` (`{rounded.none}`)
- Padding: `12px 12px 12px 12px`
- Text: `#FFFFFF` (`{colors.primary}`)
- Font: Inter, 16px, weight 400
- Line Height: 1.5 (24px)
- Width: 373px
- Height: ~720px (variable)

### Navigation

**Nav Link (Default)**
- Background: `rgba(0, 0, 0, 0)` (transparent)
- Border: none
- Border Radius: `0px`
- Text: `#A1A1A1` (`{colors.body}`)
- Font: Inter, 14px, weight 400
- Line Height: 1.5 (21px)
- Width: 173px
- Height: 29px
- Padding: `0px`
- Hover State: Border colour changes to `#A2A2A2` or `rgb(162, 162, 162)` (slight highlight)

### Links

**Link (Default)**
- Background: `rgba(0, 0, 0, 0)` (transparent)
- Border: none
- Text: `#737373` (`{colors.muted}`)
- Font: Inter, 13px, weight 400
- Line Height: 1.5 (19.5px)
- Padding: `5px 8px 5px 8px`
- Width: 131px
- Height: 29.5px
- Hover State: Border colour shifts to `rgb(251, 107, 35)` (warm orange)

**Link Small**
- Background: `rgba(0, 0, 0, 0)` (transparent)
- Border: none
- Text: `#737373` (`{colors.muted}`)
- Font: Inter, 14px, weight 400
- Line Height: 1.5 (21px)
- Padding: `4px 0px 4px 0px`
- Width: 54px
- Height: 29px

### Footer

**Footer Section**
- Background: `rgba(0, 0, 0, 0)` (transparent)
- Border: `1px dotted #272727` (`{colors.hairline}`)
- Text: `#737373` (`{colors.muted}`)
- Font: Inter, 12px, weight 400
- Line Height: 1.5 (18px)
- Padding: `0px`
- Width: 798px
- Height: 112px

## 5. Layout Principles

### Spacing System

The system uses a **4px base unit** with a modular scale:
- `{spacing.xxs}` = 4px — micro spacing between inline elements
- `{spacing.xs}` = 8px — tight spacing, component padding
- `{spacing.sm}` = 12px — small component padding
- `{spacing.md}` = 16px — standard padding and gutters
- `{spacing.lg}` = 20px — medium section spacing
- `{spacing.xl}` = 24px — large component spacing
- `{spacing.xxl}` = 28px — large spacing between sections
- `{spacing.xxxl}` = 32px — extra-large spacing
- `{spacing.section}` = 40px — major section separation
- `{spacing.band}` = 60px — full-width band/hero spacing

**Usage Context:**
- Micro spacing (4–8px): icon-to-text gaps, button internal padding
- Comfortable spacing (12–20px): card padding, nested component margins
- Section spacing (40–60px): distance between major content zones, hero layering

### Grid & Container

- **Max Width**: 806px (content column) — maintains readability on large viewports
- **Column Strategy**: 5-column grid measured across all breakpoints; never changes
- **Section Pattern**: Centered container with even `{spacing.md}` (16px) padding on mobile, `{spacing.sm}` (12px) on tablet+; gutters remain consistent
- **Viewport Scaling**: Content scales to fit, but max-width cap prevents stretching

### Whitespace Philosophy

Whitespace is **strategic and minimal**. The system avoids symmetry in favour of asymmetric breathing room. Padding inside components (`{spacing.md}` — 16–18px) is consistent and generous; margins between sections (`{spacing.section}` — 40px) create natural pauses. Negative space is intentional—every gap has a function, typically separating content tiers or inviting focus to a primary element. The dotted borders serve as visual "locks" rather than visual noise, containing elements without heavyweight framing.

### Border Radius Scale

- `{rounded.none}` = 0px — Cards, containers, and most structural elements; creates geometric sharpness
- `{rounded.xs}` = 6px — Small buttons and minor interactive elements; subtle softening
- `{rounded.sm}` = 15px — Avatar images and small visual accents; medium rounding
- `{rounded.md}` = 20px — Profile images and featured circular elements; strong rounding
- `{rounded.full}` = 9999px — Primary call-to-action buttons; pill-shaped for emphasis

### Border Widths

- **Thin**: 1px (`{colors.hairline}` — `#272727`) — applied to all cards, dotted style; primary structural border weight

## 6. Depth & Elevation

The system employs **colour-blocking** and **opacity layering** in place of shadows. Depth is signaled through surface colour changes and subtle opacity modulation rather than drop shadows.

| Level | Treatment | Use |
|---|---|---|
| Flat / Base | No shadow; `background: rgba(23, 23, 23, 0.42)` or canvas | Default card and container state |
| Lifted / Hover | Box Shadow: `rgba(255, 255, 255, 0.06) 0px 4px 14px 0px` | Primary button; slight outer glow on interaction |
| Interactive Focus | Box Shadow applied on `:focus-visible` state; exact shadow deferred to system defaults | Input and link focus rings |
| Disabled | `opacity: 0.6` — reduced brightness | Inactive or unavailable states |

### Shadow Philosophy

The system **minimizes drop shadows**. Where shadows exist, they serve as glows or top-lights (white with very low opacity) rather than depth cues. Primary elevation comes from **background colour shifts**—moving from `{colors.canvas}` (`#0F0E0E`) to `{colors.surface}` (`#171717`) creates a perceptible lift. This approach maintains the stark, flat aesthetic while allowing subtle hierarchy through tone rather than blur.

### Opacity Levels

- `0.04` (4%) — Minimal overlay; nearly imperceptible tint
- `0.86` (86%) — Strong presence; near-opaque
- `0.94` (94%) — Opaque with slight transparency; used for surface underlays
- `0.96` (96%) — Near-full opacity; subtle fade
- `0.97` (97%) — Almost opaque; imperceptible fade on hover
- `0.99` (99%) — Near-full presence; button backgrounds

### Z-index / Layering

- `z-index: 1` — Base layer; default components
- `z-index: 2` — Slightly elevated; secondary surfaces
- `z-index: 10` — Dropdown and overlay elements; above main content
- `z-index: 50` — Modal and top-level interactive overlays; highest stacking for modals and critical UI

## 7. Do's and Don'ts

### Do

- **Use Instrument Serif for all display and heading tiers** (`{typography.display}` through `{typography.heading-sm}`). Serif typography defines the brand voice and creates deliberate visual hierarchy.
- **Pair Inter body text with Instrument Serif headings**. The sans–serif transition at body scale (`{typography.body-lg}` and below) maintains readability while the serif anchors remain.
- **Apply `{colors.primary}` (`#FFFFFF`) to primary headings, CTAs, and active states**. It is the brand's dominant accent.
- **Use `{rounded.full}` (9999px) exclusively for primary CTAs** to signal highest-priority actions. Reserve `{rounded.none}` (0px) for cards and structural elements.
- **Enforce 1px dotted `{colors.hairline}` borders on cards and containers**. This visual device is core to the design language.
- **Respect the `{spacing.md}` (16px) standard for padding** inside components; use `{spacing.section}` (40px) for major section breaks.
- **Leverage opacity for state changes** (disabled: 0.6, hover: 0.9) rather than introducing new colours. This maintains palette consistency.
- **Test gradients on hero sections** using the five provided gradient overlays; they inject colour accent and depth without adding UI noise.
- **Keep line-height on display text tight** (0.98–1); preserve 1.5 for body scales to ensure comfort and accessibility.

### Don't

- **Do not introduce drop shadows as primary depth signals.** Use colour-blocking and opacity instead.
- **Do not apply `{rounded.md}` or `{rounded.sm}` to primary buttons or main containers.** Reserve pill shapes (`{rounded.full}`) for CTAs only.
- **Do not break the 4px spacing base unit** (multiples: 4, 8, 12, 16, 20, 24, 28, 32, 40, 60). All spacing must align to this grid.
- **Do not use the unassigned `{colors.neutral-1}` (`#EEEEEE`) without design review.** Its role is decorative; do not assign semantic meaning.
- **Do not add semantic status colours (error red, success green, warning yellow).** The site does not declare these; if needed, propose them as an extension, not as a base assumption.
- **Do not decrease button padding below 8px horizontal** or introduce buttons smaller than 11px font. Maintain touch target clarity.
- **Do not apply letter-spacing of 0px to display text.** The `-1.82px` tracking on `{typography.display}` is intentional; respect negative tracking on large headlines.
- **Do not mix Instrument Serif with other serif fonts.** It is the exclusive display font; use Inter or Geist Mono only.
- **Do not render cards with `border-radius` > 6px unless they are avatars** (which use `{rounded.md}` — 20px). Sharp corners (`{rounded.none}`) define structural identity.
- **Do not ignore hover states on interactive elements.** Cards shift text to orange (`rgb(251, 107, 35)`); links and nav items gain subtle border colour shifts. These are not optional flourishes.

## 8. Responsive Behavior

### Breakpoints

| Viewport | Content Column | Grid Columns | Nav Links Visible | Menu Toggle | Display Heading | Body Text | Section Padding |
|---|---|---|---|---|---|---|---|
| 375px (Mobile) | 349px | 5 | 0 | yes | 41px | 16px | 16px (both sides) |
| 768px (Tablet) | 734px | 5 | 3 | no | 52px | 16px | 8px (both sides) |
| 1024px (Desktop) | 806px | 5 | 3 | no | 52px | 16px | 8px (both sides) |
| 1280px (Large) | 806px | 5 | 3 | no | 52px | 16px | 8px (both sides) |
| 1440px (XL) | 806px | 5 | 3 | no | 52px | 16px | 8px (both sides) |

**Key Breakpoint Rules:**
- **Mobile-to-Tablet Collapse (< 768px):** Navigation menu collapses into hamburger toggle; no nav links visible; heading size reduces from 52px to 41px; section padding increases to 16px to accommodate smaller viewports.
- **Tablet Expansion (≥ 768px):** Navigation links appear (3 visible); menu toggle hides; heading size restores to 52px; section padding reduces to 8px; content column expands to 734px.
- **Desktop+ (≥ 1024px):** Content column caps at 806px; no further scaling. All states stable.

### Touch Targets

- **Minimum button height**: 44px (primary large buttons; measured)
- **Minimum button width**: 144px (primary large buttons; measured)
- **Minimum tap area for interactive elements**: 30px × 30px (small buttons measured at 30px height)
- **Link padding**: Minimum 4px–8px to ensure 24px+ accessible touch zone
- **Nav link spacing**: 14px font with 21px line-height; minimum 8px horizontal padding recommended

### Collapsing Strategy

- **Mobile (< 768px):**
  - Single-column layout; no grid multi-column rendering
  - Full-width content with 16px gutters
  - Nav menu collapses to toggle; drawer or offscreen menu recommended
  - Display heading reduces to 41px to preserve space
  - All other typography scales remain; body stays 16px
  - Cards and containers remain `{rounded.none}` (0px) sharp

- **Tablet (768px–1023px):**
  - Content column expands to 734px; centered with 8px side padding
  - Nav links appear; menu toggle hides
  - Heading returns to full 52px
  - Grid columns static at 5; no reflowing
  - Spacing reduces to 8px; section breaks remain at 40px

- **Desktop (≥ 1024px):**
  - Content column caps at max-width 806px; no further expansion
  - All nav and controls fully visible
  - All typography at full scale (52px display, 27px body XL)
  - Identical to tablet+ layout; no further changes

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA**: Brand / Ink (`{colors.primary}` — `#FFFFFF`) — Use on primary button backgrounds, headings, active states, and brand highlights
- **Canvas / Background**: Canvas (`{colors.canvas}` — `#0F0E0E`) — Page background and deepest neutral
- **Card / Surface**: Surface (`{colors.surface}` — `#171717`) — Container backgrounds; create depth via colour shift
- **Body Text**: Body (`{colors.body}` — `#A1A1A1`) — Standard paragraph and descriptive copy
- **Muted / Secondary**: Muted (`{colors.muted}` — `#737373`) — Captions, footer text, and de-emphasized labels
- **Borders / Hairlines**: Hairline (`{colors.hairline}` — `#272727`) — 1px dotted borders on all cards and structural elements
- **Accent Overlays**: Gradient overlays (lime, rose, orange, cyan) — Reserve for hero sections and decorative hero layers only

### Iteration Guide

1. **Start with Instrument Serif on display and Heading MD and above** (`{typography.display}` through `{typography.heading-sm}`). Serif is the brand voice; sans-serif (Inter) is secondary and subordinate.

2. **All buttons with primary intent must use `{rounded.full}` (9999px pill shape) and `{colors.primary}` (#FFFFFF) background**. Secondary buttons are small and dotted-border.

3. **Every card and container must have a `1px dotted` border in `{colors.hairline}` (#272727)**. This is structural and non-negotiable; it defines the design language.

4. **Spacing must follow the 4px base unit scale** (4, 8, 12, 16, 20, 24, 28, 32, 40, 60px). Use `{spacing.md}` (16px) as the default, `{spacing.section}` (40px) for major breaks.

5. **Depth comes from colour shifts and opacity, not shadows**. Swap `rgba(23, 23, 23, 0.42)` for `{colors.canvas}` to elevate; use `opacity: 0.6` for disabled; apply subtle white glows (e.g., `rgba(255, 255, 255, 0.06) 0px 4px 14px 0px`) only on primary hover states.

6. **Typography hierarchy is weight + size, not size alone**. Use 400 for body; use 600–700 for captions and emphasis to create micro-hierarchy without increasing font size.

7. **Apply the responsive breakpoint logic strictly**: 375px (mobile, hamburger nav, 41px headings), 768px+ (tablet, visible nav, 52px headings, 806px max-width on 1024px+).

8. **Hover states shift card text to warm orange** (`rgb(251, 107, 35)`). Nav links gain subtle border shifts. Buttons reduce to `opacity: 0.9`. These are not optional; they define interactivity.

9. **Letter-spacing is intentional**: `-1.82px` on `{typography.display}` (52px headings) is the brand's dramatic hallmark. Respect it; do not round to 0px.

10. **Code and technical accents use Geist Mono with uppercase transforms** (`{typography.code-sm}` through `{typography.code-xs}`). Reserve for labeling, version numbers, or technical UI elements; avoid in body prose.

### Implementation Checklist

- [ ] All headings rendered in Instrument Serif (Heading MD and above use `{typography.heading-md}` at 18px 700 weight; H1/Display use `{typography.display}` at 52px 400 weight with -1.82px tracking)
- [ ] Body copy in Inter (`{typography.body-md}` or `{typography.body-lg}`)
- [ ] Primary CTA buttons pill-shaped (`{rounded.full}`) with white background (`#FFFFFF`)
- [ ] All cards and containers have 1px dotted `#272727` border
- [ ] Spacing follows 4px base unit (multiples only: 4, 8, 12, 16, 20, 24, 28, 32, 40, 60)
- [ ] Depth via colour-blocking; shadows minimal and white-based only on primary hover
- [ ] Hover states applied: cards → orange text, buttons → 0.9 opacity, nav → border shift
- [ ] Responsive breakpoints enforced: 375px (mobile nav collapse, 41px display), 768px+ (3 nav links visible, 52px display, 806px max on 1024px+)
- [ ] No semantic status colours present; extend with design review if error/success/warning needed

## 10. Known Gaps

- **No semantic status ramp.** The site does not expose error, success, warning, or info colours in its measured styles. If a colour-coded status system is needed, it must be proposed as a new extension, not assumed from this extraction.
- **1 colour with no measured role.** `{colors.neutral-1}` (`#EEEEEE`) appears in the palette but has no explicit usage pattern. Treat it as decorative or fallback; do not assign semantic meaning without usage evidence.
- **Limited interaction state coverage.** Only hover states and disabled states were extracted from the stylesheet. Focus-visible states reference default system shadows (not measured here); active, focus, and other pseudo-states may exist on the live site but were not captured. Test in browser to confirm full state coverage.
- **One page analysed.** Only the portfolio homepage was measured. Subpages (Projects, About), authenticated areas, and form submission states were not visited. Patterns may differ on deeper pages.
- **Line-height not measured for code typography.** `{typography.code-sm}` through `{typography.code-xs}` do not include explicit line-height values (marked as "not measured"). Assume line-height 1.5 or use system defaults; verify in context.
- **No explicit focus ring colours.** Focus states reference Tailwind CSS shadow tokens (`var(--tw-ring-shadow)`, etc.). Exact focus ring colours and stroke weights were not extracted; infer from browser defaults or measure the live page.
- **No dark/light mode data.** Only the dark theme was measured. If light mode exists, it must be extracted separately.
- **No animation or transition data.** Timing, easing, and motion properties were not included in the extraction. All interactivity assumed instant or CSS-default durations.
- **Form inputs and validation states not extracted.** While links and buttons were measured, detailed form control styling (input focus, validation borders, success/error messaging) was not captured.
- **Gradient overlay usage context incomplete.** Five gradients were extracted, but exact application context (on which hero sections, opacity, blending modes) is inferred from the homepage image only. Other pages may use them differently.