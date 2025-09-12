import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
        mono: 'var(--font-mono)',
      },
      colors: {
        // Map semantic tokens to Tailwind colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--border))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        ring: 'hsl(var(--ring))',
        // Additional status colors
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          foreground: 'hsl(var(--warning-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
        },
        // Color ramps for direct access
        'primary-ramp': {
          50: 'var(--color-primary-50)',
          100: 'var(--color-primary-100)',
          200: 'var(--color-primary-200)',
          300: 'var(--color-primary-300)',
          400: 'var(--color-primary-400)',
          500: 'var(--color-primary-500)',
          600: 'var(--color-primary-600)',
          700: 'var(--color-primary-700)',
          800: 'var(--color-primary-800)',
          900: 'var(--color-primary-900)',
        },
        secondary: {
          50: 'var(--color-secondary-50)',
          100: 'var(--color-secondary-100)',
          200: 'var(--color-secondary-200)',
          300: 'var(--color-secondary-300)',
          400: 'var(--color-secondary-400)',
          500: 'var(--color-secondary-500)',
          600: 'var(--color-secondary-600)',
          700: 'var(--color-secondary-700)',
          800: 'var(--color-secondary-800)',
          900: 'var(--color-secondary-900)',
        },
        neutral: {
          50: 'var(--color-neutral-50)',
          100: 'var(--color-neutral-100)',
          200: 'var(--color-neutral-200)',
          300: 'var(--color-neutral-300)',
          400: 'var(--color-neutral-400)',
          500: 'var(--color-neutral-500)',
          600: 'var(--color-neutral-600)',
          700: 'var(--color-neutral-700)',
          800: 'var(--color-neutral-800)',
          900: 'var(--color-neutral-900)',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        // Responsive type scale
        'body-sm': [
          'var(--text-body-size, 15px)',
          { lineHeight: 'var(--text-body-line-height, 20px)', fontWeight: 'var(--text-body-weight, 380)' }
        ],
        'body-md': [
          'var(--text-body-size, 17px)',
          { lineHeight: 'var(--text-body-line-height, 22px)', fontWeight: 'var(--text-body-weight, 380)' }
        ],
        'body-lg': [
          'var(--text-body-size, 18px)',
          { lineHeight: 'var(--text-body-line-height, 22px)', fontWeight: 'var(--text-body-weight, 380)' }
        ],
        'h1-sm': [
          'var(--text-h1-size, 28px)',
          { lineHeight: 'var(--text-h1-line-height, 36px)', fontWeight: 'var(--text-h1-weight, 620)' }
        ],
        'h1-md': [
          'var(--text-h1-size, 34px)',
          { lineHeight: 'var(--text-h1-line-height, 42px)', fontWeight: 'var(--text-h1-weight, 620)' }
        ],
        'h1-lg': [
          'var(--text-h1-size, 42px)',
          { lineHeight: 'var(--text-h1-line-height, 48px)', fontWeight: 'var(--text-h1-weight, 620)' }
        ],
        'h2-sm': [
          'var(--text-h2-size, 20px)',
          { lineHeight: 'var(--text-h2-line-height, 26px)', fontWeight: 'var(--text-h2-weight, 475)' }
        ],
        'h2-md': [
          'var(--text-h2-size, 23px)',
          { lineHeight: 'var(--text-h2-line-height, 30px)', fontWeight: 'var(--text-h2-weight, 475)' }
        ],
        'h2-lg': [
          'var(--text-h2-size, 26px)',
          { lineHeight: 'var(--text-h2-line-height, 32px)', fontWeight: 'var(--text-h2-weight, 475)' }
        ],
      },
      spacing: {
        // Map spacing tokens
        0: 'var(--space-0)',
        1: 'var(--space-1)',
        2: 'var(--space-2)',
        3: 'var(--space-3)',
        4: 'var(--space-4)',
        6: 'var(--space-6)',
        8: 'var(--space-8)',
        10: 'var(--space-10)',
        12: 'var(--space-12)',
        16: 'var(--space-16)',
        20: 'var(--space-20)',
        24: 'var(--space-24)',
      },
      borderRadius: {
        // Map radius tokens
        none: 'var(--radius-none)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        // Map shadow tokens
        0: 'var(--shadow-0)',
        1: 'var(--shadow-1)',
        2: 'var(--shadow-2)',
        3: 'var(--shadow-3)',
        4: 'var(--shadow-4)',
        focus: 'var(--shadow-focus)',
      },
      zIndex: {
        // Map z-layer tokens
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        modal: 'var(--z-modal)',
        popover: 'var(--z-popover)',
        toast: 'var(--z-toast)',
        tooltip: 'var(--z-tooltip)',
      },
      animation: {
        // Motion tokens
        'fade-in': 'fadeIn var(--duration-med) var(--ease-standard)',
        'fade-out': 'fadeOut var(--duration-fast) var(--ease-standard)',
        'slide-in': 'slideIn var(--duration-med) var(--ease-emphasized)',
        'slide-out': 'slideOut var(--duration-fast) var(--ease-standard)',
        'scale-press': 'scalePress var(--duration-fast) var(--ease-standard)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideOut: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-10px)', opacity: '0' },
        },
        scalePress: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(var(--scale-press))' },
          '100%': { transform: 'scale(1)' },
        },
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        med: 'var(--duration-med)',
        slow: 'var(--duration-slow)',
      },
      transitionTimingFunction: {
        standard: 'var(--ease-standard)',
        emphasized: 'var(--ease-emphasized)',
      },
    },
  },
  plugins: [],
}

export default config
