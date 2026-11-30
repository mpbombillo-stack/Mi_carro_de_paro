---
name: "CrashCart RX — Clinical System"
description: "High-contrast clinical design system for CrashCart RX, built for zero-paper emergency crash cart and pharmaceutical kit control under standard ADT-SRF-FR-025."
---

## Overview

CrashCart RX is a high-contrast, clinical-grade design system engineered for hospital pharmacy directors (Químicos Farmacéuticos) and senior nursing staff (Enfermería Superior) operating in emergency, ICU, surgery, and inpatient wards in Colombia. The visual language prioritizes rapid scanning under pressure, unambiguous sanitary semaphore coding, and paperless traceability.

The aesthetic is **Clinical Modernism**: crisp white card surfaces over a cool slate canvas, structured 1px hairline borders, strict tabular numerals for lot numbers, serials, and expiration countdowns, and high-contrast semantic badges paired with iconography and text labels so color is never the sole signal.

## Colors

The palette anchors on a deep clinical blue (`#0F4C81`) for primary actions, institutional trust, and active navigation, set against a cool hospital slate background (`#F8FAFC`) and pure white cards (`#FFFFFF`) framed by subtle `#E2E8F0` borders.

Sanitary semaphore tokens are strictly reserved for medication and medical device expiration status, INVIMA contingency alerts, and seal verification states—never decorative use:
- **Vencido (`#881337`)**: Dark crimson/purple for expired items requiring immediate quarantine and replacement.
- **Rojo (`#DC2626`)**: Alert red for items expiring in under 6 months ("Para Cambiar y Reemplazar").
- **Amarillo (`#D97706`)**: Clinical amber for items expiring between 6 and 12 months.
- **Verde (`#059669`)**: Emerald green for compliant items with over 12 months of shelf life.
- **Desabastecido / Back-order (`#475569`)**: Slate gray for national shortage / INVIMA contingency items.

```yaml
colors:
  primary: "#0F4C81"
  on-primary: "#FFFFFF"
  primary-container: "#EAF1FF"
  on-primary-container: "#001C37"
  primary-hover: "#0A3A63"
  surface: "#F8FAFC"
  on-surface: "#0F172A"
  surface-card: "#FFFFFF"
  on-surface-card: "#0F172A"
  surface-muted: "#F1F5F9"
  on-surface-muted: "#475569"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  status-expired: "#881337"
  on-status-expired: "#FFFFFF"
  status-expired-container: "#FFF1F2"
  on-status-expired-container: "#881337"
  status-red: "#DC2626"
  on-status-red: "#FFFFFF"
  status-red-container: "#FEF2F2"
  on-status-red-container: "#991B1B"
  status-amber: "#D97706"
  on-status-amber: "#1E293B"
  status-amber-container: "#FFFBEB"
  on-status-amber-container: "#92400E"
  status-green: "#059669"
  on-status-green: "#02211A"
  status-green-container: "#ECFDF5"
  on-status-green-container: "#065F46"
  status-backorder: "#475569"
  on-status-backorder: "#FFFFFF"
  status-backorder-container: "#F1F5F9"
  on-status-backorder-container: "#334155"
```

## Typography

**Albert Sans** provides geometric clarity for clinical headers, KPI figures, and ward titles. **Lato** handles all body copy, table cells, and form labels with high legibility at compact sizes. **Spline Sans Mono** is mandatory for seal serial numbers (`#22213390`), lot codes, INVIMA sanitary registries, expiration dates (`YYYY-MM-DD`), and integrity hashes, always paired with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Albert Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Albert Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Albert Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Albert Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Albert Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **Fluid Responsive Grid** (`max-w-[1440px]` centered container on desktop with `24px` page margins, collapsing cleanly to `16px` margins on tablet and mobile). A strict `4px` / `8px` spacing scale governs all internal card padding (`16px`–`24px`) and grid gaps (`16px`–`24px`). Data tables and cart grids support high-density scanning without visual crowding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

CrashCart RX uses **crisp low-contrast outlines** (`1px solid #E2E8F0`) on `#FFFFFF` cards over `#F8FAFC` surfaces, keeping visual noise low in bright hospital lighting. Modals and popovers use subtle ambient shadows (`shadow-lg`) combined with a `1px` border to separate interactive overlays (such as the seal-break audit wizard or omnibox search results) from the underlying workspace.

## Shapes

Controlled, functional radii reinforce clinical precision: `8px` (`DEFAULT`) for buttons, inputs, and table containers; `12px` (`md`) for KPI cards and crash cart cards; `16px` (`lg`) for modals and signature pads; and `9999px` (`full`) for semaphore status pills and role badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are immediate and restrained (`100ms`–`200ms`) so clinicians never wait on decorative animations during an emergency lookup. Interactive hover and filter states transition color and opacity cleanly without layout shifts.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Precise, authoritative, and calm—written in Colombian clinical-pharmaceutical Spanish (e.g., *Químico Farmacéutico*, *Registro Sanitario INVIMA*, *Vital No Disponible*, *Candado Instalado*, *Código Azul*).
- **Capitalisation:** Sentence case for headings, buttons, and table headers; uppercase only for compact regulatory acronyms (`INVIMA`, `QF`, `UCI`, `ADT-SRF-FR-025`).
- **Button and action labels:** Action-oriented verb phrases (*Registrar Apertura / Auditoría*, *Reemplazar / Rotar Ítem*, *Generar Orden de Alistamiento*, *Firmar y Validar*).
- **Dates & numbers:** Strict ISO `YYYY-MM-DD` for expiration dates (`FV 2027-01-31`) with day-countdown badges (`-12 días`, `63 días`), and monospace `tabular-nums` for all serials, lots, and quantities.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
