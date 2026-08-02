# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Rendera
**Category:** Architecture / Interior Visualization SaaS

**Curation note:** the auto-generated design system (query: "AI architectural
visualization SaaS...") returned the generic AI-purple/pink palette
(`#7C3AED` / `#EC4899`), which `pro-rules.md`'s anti-pattern list explicitly
flags as a cliché to avoid for AI products. Replaced below with a targeted
combination pulled from `--domain color "architecture interior"`,
`--domain style "architecture editorial"`, and `--domain typography
"editorial sophisticated architecture"` — chosen to read as an architecture
tool first, AI product second.

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#171717` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#404040` | `--color-secondary` |
| Accent/CTA | `#A16207` | `--color-accent` |
| Background | `#FFFFFF` | `--color-background` |
| Foreground | `#171717` | `--color-foreground` |
| Muted | `#F5F5F4` | `--color-muted` |
| Muted Foreground | `#64748B` | `--color-muted-foreground` |
| Border | `#E5E5E5` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| Ring | `#171717` | `--color-ring` |

**Color Notes:** Minimal near-black + warm bronze/gold accent (source:
colors.csv "Architecture / Interior"). Accent value WCAG-adjusted for 3:1
against white. Dark mode: invert primary/background (`#0A0A0A` bg,
`#FAFAFA` fg), keep the same accent — it holds contrast on dark too.

### Typography

- **Heading/Display Font:** Playfair Display (serif — hero, section titles, marketing pages)
- **Body/UI Font:** Inter (sans — app UI, dashboard, forms, body copy)
- **Mood:** elegant, sophisticated, premium, editorial, timeless, highly legible
- **Google Fonts:** [Playfair Display + Inter](https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');
```

**Usage rule:** Playfair Display only for large display text (hero
headline, page titles ≥ text-3xl). Everything else — nav, buttons, forms,
cards, dashboard, body copy — is Inter. Never mix serif into dense UI; it
kills legibility at small sizes.

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #171717;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Accent/CTA Button (use sparingly — one per view) */
.btn-accent {
  background: #A16207;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #171717;
  border: 2px solid #171717;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid #E5E5E5;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
  transition: all 200ms ease;
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E5E5E5;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #171717;
  outline: none;
  box-shadow: 0 0 0 3px rgba(23,23,23,0.1);
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Swiss Modernism 2.0 (grid discipline, Inter/Helvetica-family
type, mathematical spacing, high contrast, single accent color) — chosen
over "3D Product Preview" (the raw auto-generated match) because this app's
actual 3D content is server-generated render *images*, not an interactive
3D viewport; a real-time rotatable-model style would misrepresent the
product.

**Keywords:** strict 12-column grid, 8px base spacing unit, high contrast,
asymmetric balance, minimal decoration, clear hierarchy.

**Best For:** SaaS, architecture, editorial, professional tools — matches
the target audience (architects, interior designers, real estate pros).

**Key Effects:** subtle hover lifts (translateY -2px), 150-300ms
transitions, no gradients/glassmorphism, no purple/AI-cliché color washes.

### Page Pattern (Marketing/Home)

- **Section Order:** Nav → Hero (headline + subhead + primary CTA + hero
  visual: a floor-plan-to-render before/after) → How it works (3 steps) →
  Feature highlights → Social proof / example gallery → Final CTA → Footer.
- **CTA Placement:** Primary CTA in nav + hero + final section. Never more
  than one accent-colored CTA visible per viewport.

---

## Anti-Patterns (Do NOT Use)

- ❌ AI purple/pink gradients (`#7C3AED`, `#EC4899` family) — the generic
  "AI SaaS" look; explicitly avoided here.
- ❌ Excessive decoration, glassmorphism, or skeuomorphic textures.
- ❌ Emojis as icons — use SVG icons (Lucide).
- ❌ Missing `cursor:pointer` on clickable elements.
- ❌ Layout-shifting hovers (avoid scale transforms that shift layout).
- ❌ Low contrast text — maintain 4.5:1 minimum.
- ❌ Instant state changes — always transition 150-300ms.
- ❌ Invisible focus states.
- ❌ Serif (Playfair) used below text-3xl or in dense UI.

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (Lucide SVG icons only)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
- [ ] Accent color (`#A16207`) used sparingly — one primary CTA per view
