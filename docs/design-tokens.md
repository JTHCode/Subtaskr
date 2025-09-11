### Color Ramps

We define six ramps (primary, secondary, neutral, success, warning, destructive).

Each ramp has values from **50 → 900**, progressing from light to dark.

The base placeholder values provided were used as anchors to generate these ramps.

```json
{
  "primary": {
    "50": "#f2f5fa",
    "100": "#d9e1f2",
    "200": "#b0bfe3",
    "300": "#879ed4",
    "400": "#5f7dc5",
    "500": "#365cb6",
    "600": "#39528d",
    "700": "#1b3877",
    "800": "#132855",
    "900": "#0b2356"
  },
  "secondary": {
    "50": "#f9fbff",
    "100": "#eff3fe",
    "200": "#dee6fb",
    "300": "#cdd9f9",
    "400": "#bcccf7",
    "500": "#aabff4",
    "600": "#95ace0",
    "700": "#7d91c2",
    "800": "#6575a3",
    "900": "#4d5985"
  },
  "neutral": {
    "50": "#ffffff",
    "100": "#f9fbfc",
    "200": "#f0f7fb",
    "300": "#e1eef7",
    "400": "#d3e3ef",
    "500": "#b7cad7",
    "600": "#8fa4b3",
    "700": "#6d818e",
    "800": "#4a5962",
    "900": "#182024"
  },
  "success": {
    "50": "#fcfbe6",
    "100": "#f9f6c1",
    "200": "#f4ef7d",
    "300": "#efe746",
    "400": "#eada1f",
    "500": "#e8d82e",
    "600": "#c4b622",
    "700": "#9d911b",
    "800": "#766d14",
    "900": "#51490d"
  },
  "warning": {
    "50": "#fff3f0",
    "100": "#ffdcd6",
    "200": "#ffb4aa",
    "300": "#ff8a7c",
    "400": "#f96b59",
    "500": "#ee5e45",
    "600": "#d04c34",
    "700": "#a93d29",
    "800": "#822e1f",
    "900": "#5b1f14"
  },
  "destructive": {
    "50": "#fff1f0",
    "100": "#ffd5d2",
    "200": "#ffa7a1",
    "300": "#f9776f",
    "400": "#f24f46",
    "500": "#e83e2e",
    "600": "#c83123",
    "700": "#9f261c",
    "800": "#761c14",
    "900": "#4e120d"
  }
}

```

---

### Semantic Mappings

Semantic tokens map the ramps into roles used throughout the app.

These ensure consistency and make theming (light/dark/high contrast) easier.

```css
:root {
  /* Backgrounds */
  --bg: var(--color-neutral-50);
  --bg-muted: var(--color-neutral-100);
  --bg-inverted: var(--color-neutral-900);

  /* Foregrounds */
  --fg: var(--color-primary-900);
  --fg-muted: var(--color-neutral-600);
  --fg-inverted: var(--color-neutral-50);

  /* Accents */
  --accent: var(--color-success-500);
  --accent-hover: var(--color-success-600);
  --accent-fg: var(--color-neutral-50);

  /* Status colors */
  --destructive: var(--color-destructive-500);
  --destructive-hover: var(--color-destructive-600);
  --warning: var(--color-warning-500);
  --warning-hover: var(--color-warning-600);
  --success: var(--color-success-500);
  --success-hover: var(--color-success-600);
}

```

---

### Spacing Scale

Uses a 4-pt base. Keep it finite.

```json
{
  "space": {
    "0": "0px",
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "6": "24px",
    "8": "32px",
    "10": "40px",
    "12": "48px",
    "16": "64px",
    "20": "80px",
    "24": "96px"
  }
}

```

---

### Radius (Corners)

```css
:root {
  --radius-none: 0;
  --radius-sm: [6px];
  --radius-md: [10px];
  --radius-lg: [14px];
  --radius-xl: [18px];
  --radius-2xl: [24px]; /* card default */
  --radius-full: 9999px;
}

```

---

### Shadows / Elevation

Defines layered elevation tokens. Keep subtle.

```css
:root {
  --shadow-0: none;
  --shadow-1: 0 1px 2px rgba(0,0,0,0.06);
  --shadow-2: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-3: 0 6px 16px rgba(0,0,0,0.10);
  --shadow-4: 0 12px 24px rgba(0,0,0,0.12);
  --shadow-focus: 0 0 0 3px var(--ring);
}

```

---

### Z-Layers

Reserve ranges to prevent collisions.

```css
:root {
  --z-base: 0;
  --z-dropdown: 1000;
  --z-sticky: 1100;
  --z-modal: 1200;
  --z-popover: 1300;
  --z-toast: 1400;
  --z-tooltip: 1500;
}

```

---

### Borders & Rings

```css
:root {
  --border: [1px] solid var(--color-neutral-300);
  --border-strong: [1px] solid var(--color-neutral-400);

  --ring: var(--color-primary-500);
  --ring-offset: var(--bg);
  --ring-width: 3px;
}

```

---

### Motion (Durations & Easing)

Respect `prefers-reduced-motion`.

```css
:root {
  --ease-standard: cubic-bezier(.2,.0,.2,1);
  --ease-emphasized: cubic-bezier(.2,.0,0,.9);
  --duration-fast: 120ms;
  --duration-med: 200ms;
  --duration-slow: 320ms;
  --scale-press: 0.98;
}
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}

```

### Breakpoints & Container

Align with websites layout needs.

```json
{
  "breakpoints": {
    "sm": "640px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px"
  },
  "container": {
    "maxWidth": {
      "sm": "640px",
      "md": "768px",
      "lg": "1024px",
      "xl": "1280px"
    },
    "padding-1": "8px",
    "padding-2": "16px",
    "padding-3": "24px",
    "padding-3": "30px"
  }
}

```

---

### Overlays, Backdrops & Blurs

```css
:root {
  --overlay: rgba(0, 0, 0, 0.45);
  --backdrop-blur: [6px];
}

```

---

### State Tokens (Hover/Active/Disabled)

```css
:root {
  --state-hover-bg: color-mix(in oklab, var(--accent) 12%, transparent);
  --state-active-bg: color-mix(in oklab, var(--accent) 18%, transparent);
  --state-disabled-fg: color-mix(in oklab, var(--fg) 50%, transparent);
}

```