---
name: Terminal Monolith
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c6c6cf'
  on-secondary: '#2f3037'
  secondary-container: '#45464e'
  on-secondary-container: '#b4b4bd'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e2e1eb'
  secondary-fixed-dim: '#c6c6cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#45464e'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display:
    fontFamily: Geist
    fontSize: 3.5rem
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-mobile:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: '1.15'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 1.75rem
    fontWeight: '500'
    lineHeight: '1.25'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-sm:
    fontFamily: Geist
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  code-block:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.04em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.06em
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
  space-3xl: 6rem
---

## Brand & Style

This design system embodies high-rigor engineering, structural restraint, and absolute clarity tailored for a networking and IT infrastructure portfolio. The aesthetic draws heavily from technical minimalism, system diagnostic consoles, and modernist Swiss typography. It deliberately strips away chromatic noise to foreground architecture, protocol diagrams, topology models, and operational capabilities.

The target audience—senior infrastructure engineers, cloud architects, technical recruiters, and engineering hiring managers—evaluates portfolios under time constraints. Therefore, the interface prioritizes hyper-legibility, structural rhythm, zero superfluous ornamentation, and instant scanning. 

Design direction:
- **Severe Minimalism & Terminal Precision**: Pure deep black canvas, stark monochromatic contrasts, and razor-sharp architectural borders.
- **Architectural Cadence**: Intentional distribution of whitespace, strict modular hierarchies, and tabular alignments that evoke network configuration files and telemetry dashboards.
- **Engineered Restraint**: No saturated accents, decorative drop shadows, or decorative gradients. Visual weight is communicated strictly through typographic contrast, precise boundary rules, and inverse polarity shifts.

## Colors

The palette operates under an uncompromising monochrome discipline. Depth and structure are derived solely through luminance tiers, stark opacities, and fine-gauge boundaries.

- **Background Canvas (`#000000` / `#0a0a0a`)**: Deep, pitch-black ground that minimizes eye strain and creates a structural foundation reminiscent of terminal environments.
- **Surface Elevation (`#121212` / `#18181b`)**: Used sparingly for elevated cards or code/configuration blocks to differentiate surface planes from the void canvas without resorting to color.
- **Primary / Dominant (`#ffffff`)**: High-contrast stark white reserved for critical headlines, prominent metrics, interactive hover inversions, and high-priority status indicators.
- **Secondary / Supporting (`#a1a1aa`)**: Muted zinc-tinted neutral for technical body copy, metadata, secondary labels, and protocol parameters.
- **Subtle / Ghost (`#52525b`)**: Low-luminance neutral strictly for timestamps, dormant states, inactive breadcrumbs, and decorative matrix lines.
- **Borders & Dividers (`rgba(255, 255, 255, 0.12)` or `#27272a`)**: Ultra-thin rules defining network partitions, code boundaries, and modular card perimeters.

## Typography

The typographic hierarchy utilizes two precise typefaces: **Geist** for crisp, clinical structural prose and editorial statements, and **JetBrains Mono** for code fragments, metadata, system tags, routing metrics, and hardware specifications.

Rules for application:
- **Headings & Hierarchy**: Set display headlines tight with negative tracking. Keep titles clear, clinical, and unembellished.
- **Technical Annotations**: All metadata (IP notations, CIDR blocks, protocol names like BGP/OSPF/VLAN, dates, ping rates) must render in `JetBrains Mono` using `label-md` or `label-sm` in uppercase with subtle tracking.
- **Tabular Data**: Where performance numbers or routing tables are displayed, enable monospace tabular lining figures to maintain column fidelity.
- **Contrast Ratios**: Primary narrative elements are rendered in `#ffffff`, secondary technical descriptions in `#a1a1aa`. Inactive captions must never drop below WCAG AA compliance against deep black surfaces.

## Layout & Spacing

The structural layout uses a fixed 12-column engineering grid with strict horizontal rule lines acting as modular delimiters. The philosophy is derived from blueprint schematics: clean alignment, deliberate white/black void space, and scannable blocks.

- **Grid Geometry**: 12-column grid capped at a maximum width of `1280px` on desktop, centering cleanly within wide viewports. Tablet transitions to an 8-column layout, and mobile reflows to a single-column sequence with standard `1.25rem` outer gutters.
- **Rhythm & Partitioning**: Section divisions avoid soft backgrounds. Instead, sections are segmented with single-pixel horizontal boundaries (`border-neutral-800` or `1px solid rgba(255,255,255,0.1)`).
- **Density Contrast**: Data-heavy nodes (e.g., topology stats, hardware racks, network interfaces) feature compact spacing (`space-xs` to `space-sm`), contrasted against expansive spacing (`space-2xl` to `space-3xl`) between major case studies and narrative sections.

## Elevation & Depth

This system strictly rejects faux drop shadows, colorful atmospheric glows, and blurred glassmorphism. Visual depth is engineered through layered surface tonality and crisp boundary lines.

- **Level 0 (Canvas Base)**: Pure `#000000` or `#0a0a0a`. The foundational void for overall page composition.
- **Level 1 (Sub-surface / Structural Cells)**: `#121212` with a 1px perimeter of `rgba(255, 255, 255, 0.08)`. Used for project cards, terminal windows, and infrastructure specs.
- **Level 2 (Active / Hover / Overlay)**: Surface shifts to `#18181b` with border luminance ascending to `rgba(255, 255, 255, 0.25)`.
- **Level 3 (Modal / Diagnostic Tooltips)**: `#0a0a0a` background enclosed by a solid `1px solid #ffffff` border.
- **Focus & Interaction Rules**: Focus rings are rendered as a clean `1px solid #ffffff` offset by `2px` of `#000000` void space, maintaining crisp architectural separation.

## Shapes

The design system enforces a zero-radius (`0px`) sharp corner philosophy. Every element—buttons, input fields, badges, cards, code previews, and status indicators—features uncompromising right angles.

- **Monolithic Geometry**: Absolute square and rectangular edges reinforce the aesthetic of hardware server racks, patch panels, and CLI displays.
- **Borders & Outlines**: Standard borders are uniform `1px` crisp lines. No tapered or variable-width strokes.
- **Status Markers**: Status pips or interface node indicators are square blocks (`6px x 6px` or `8px x 8px`), never circular dots.

## Components

### Buttons
- **Primary Action**: Stark white solid fill (`#ffffff`), pitch-black text (`#000000`), font weight `500` in `JetBrains Mono` (`label-md`). Hover state inverts to `#000000` background with a crisp `1px solid #ffffff` border and `#ffffff` text.
- **Secondary / Outline Action**: Transparent black background, `1px solid rgba(255, 255, 255, 0.2)` border, `#ffffff` text. Hover state elevates border to `1px solid #ffffff` and background to `rgba(255, 255, 255, 0.05)`.
- **Text / Inline Action**: `#a1a1aa` monospace text with a `1px` underline offset by `4px`. Hover state turns text and underline `#ffffff`.

### Chips & Technical Badges
- Ultra-compact rectangular chips with `0px` radius.
- Background: `rgba(255, 255, 255, 0.03)` with a `1px solid rgba(255, 255, 255, 0.12)` border.
- Typography: `JetBrains Mono` uppercase (`label-sm`), `#a1a1aa`.
- Prefix icon: Small mono glyphs (e.g., `[#]`, `::`, or `>`).

### Cards & Project Showcases
- Surface: `#0d0d0d` surrounded by `1px solid rgba(255, 255, 255, 0.1)`.
- Header: Separated by a horizontal `1px` rule containing the project category, system status, or date in `JetBrains Mono`.
- Interaction: On hover, the border shifts to `rgba(255, 255, 255, 0.3)`. No scale transforms, no vertical translation.

### Form Inputs & Terminal Fields
- Base: Transparent background, `1px solid rgba(255, 255, 255, 0.2)` border, stark white text in `Geist` or `JetBrains Mono`.
- Active / Focus: Border changes instantly to `1px solid #ffffff` without soft halo effects.
- Placeholder: Dimmed zinc `#52525b`.

### Checkboxes & Radios
- Both rendered as square boxes (`16px x 16px`) with `1px solid rgba(255, 255, 255, 0.3)`.
- Checked state: Solid `#ffffff` square fill with `#000000` check glyph or inner solid square (`8px x 8px`).

### Infrastructure Topology & Metric Nodes
- Monospaced metric panels: Large numerical figures (`display` or `headline-lg`) paired with tiny uppercase unit descriptors below in `#a1a1aa`.
- Terminal viewports: Dark `#050505` console boxes with a top bar showing file or protocol paths (e.g., `/etc/network/interfaces`) in `#71717a` with a single `1px` rule divider.