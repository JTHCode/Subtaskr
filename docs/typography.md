### Font Family

Defines primary font stack(s). Include fallbacks.

- **Heading Font** → [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- **Body Font** → [Inter](https://fonts.google.com/specimen/Inter)
- **Mono Font (for code/AI output)** → [Cascadia Code](https://fonts.google.com/specimen/Cascadia+Code)

```css
:root {
  --font-heading: "Plus Jakarta Sans", "InterVariable", system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  --font-body: "Inter", "InterVariable", system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  --font-mono: "Cascadia Code", "JetBrains Mono", "Fira Code", "Source Code Pro",
    monospace;
}

```

### Responsive Type Scale

```
{
  "sm": {
    "body": {
      "weight": 380,
      "line-height": "20px",
      "size": "15px"
    },
    "h1": {
      "weight": 620,
      "line-height": "36px",
      "size": "28px"
    },
    "h2": {
      "weight": 475,
      "line-height": "26px",
      "size": "20px"
    }
  },
  "md": {
    "body": {
      "weight": 380,
      "line-height": "22px",
      "size": "17px"
    },
    "h1": {
      "weight": 620,
      "line-height": "42px",
      "size": "34px"
    },
    "h2": {
      "weight": 475,
      "line-height": "30px",
      "size": "23px"
    }
  },
  "lg": {
    "body": {
      "weight": 380,
      "line-height": "22px",
      "size": "18px"
    },
    "h1": {
      "weight": 620,
      "line-height": "48px",
      "size": "42px"
    },
    "h2": {
      "weight": 475,
      "line-height": "32px",
      "size": "26px"
    }
  }
}

```