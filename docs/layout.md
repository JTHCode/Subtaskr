# Layout Guidelines — Subtaskr

This document defines the **app layout system, grids, and responsive breakpoints** for Subtaskr.  
Cursor AI should use this document to ensure layout decisions stay **consistent, responsive, and accessible**.

---

## 1. App Shell

- **Header (top bar)**
  - Contains: Logo, Dark/Light theme toggle, log in/sign up buttons, how-to icon
  - Sticky at the top, shadow.

- **Sidebar (left rail)**
  - Contains: Navigation (Dashboard, Create new project, Projects folder, Settings).
  - Width:  
    - Desktop: 240px 
    - Collapsed: 72px, icons only
    - Mobile: hidden, replaced by drawer.
  - Sticky below header, scrollable if content overflows.

- **Content Area**
  - Flexible, grows to fill space..

---

## 2. Grid System

- **Base grid:** 12-column fluid grid.
- **Gutters:** 24px on desktop, 16px on mobile 
- **Container max widths:**  
  Reference values from [docs/design-tokens.md](docs/design-tokens.md).

---

## 3. Responsive Breakpoints

Cursor should use breakpoints defined in [docs/design-tokens.md](docs/design-tokens.md).  
- **sm (≥640px)** → Mobile to small tablet  
- **md (≥768px)** → Tablet / small desktop  
- **lg (≥1024px)** → Desktop  
- **xl (≥1280px)** → Large desktop / widescreen  

---

## 4. Layout Patterns

### b) Modal / Drawer
- Follow modal sizing rules from [docs/uiux-brief.md](docs/uiux-brief.md).
- Drawer used for mobile navigation and narrow workflows.

---

## 5. Spacing Rules

- Base unit: 4px (see [docs/design-tokens.md](docs/design-tokens.md)).
- Vertical rhythm:
  - Section spacing: multiples of `var(--space-8)`.
  - Component spacing: `var(--space-4)` or `var(--space-6)`.
- Prefer using token variables over hard-coding pixel values.

---

## 6. Accessibility

- All scrollable regions must preserve keyboard focus.
- Sticky headers/sidebars should not obscure focused elements.
- Maintain minimum 16px text size, 24px/44px target sizes (see [docs/uiux-brief.md](docs/uiux-brief.md)).

---

## 7. Implementation Notes

- Use Tailwind utilities whenever possible (`grid`, `flex`, `gap-x`, `gap-y`).
- Custom layouts should use CSS variables for spacing/padding defined in tokens.
- Ensure `min-h-screen` is applied to root layouts.
- Theme-aware: backgrounds use `--bg` and `--bg-muted`.

---

## 8. Example Layouts

Cursor can create small demo routes under `/app/demo/layouts` to validate:

- `/demo/layouts/app-shell` → Header + Sidebar + Content scaffold.

---

## 9. File References

- Tokens: [docs/design-tokens.md](docs/design-tokens.md)  
- Typography: [docs/typography.md](docs/typography.md)  
- Accessibility & modal rules: [docs/uiux-brief.md](docs/uiux-brief.md)  

---
