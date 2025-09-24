/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': 'var(--content-max-width)',
      },
    },
    extend: {
      // Salon theme integration with Shadcn/UI
      colors: {
        // Shadcn/UI system colors
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        
        // Additional salon theme colors for direct use
        'salon-primary': 'var(--color-primary)',
        'salon-accent': 'var(--color-accent)',
        'salon-surface': 'var(--color-surface)',
        'salon-text': 'var(--color-text-primary)',
        'salon-text-secondary': 'var(--color-text-secondary)',
        'salon-success': 'var(--color-success)',
        'salon-warning': 'var(--color-warning)',
        'salon-error': 'var(--color-error)',
      },
      
      // Salon theme spacing scale
      spacing: {
        '1': 'var(--space-1)',
        '2': 'var(--space-2)',
        '4': 'var(--space-4)',
        '6': 'var(--space-6)',
        '8': 'var(--space-8)',
        '12': 'var(--space-12)',
        'sidebar': 'var(--sidebar-width)',
        'sidebar-collapsed': 'var(--sidebar-collapsed-width)',
        'header': 'var(--header-height)',
      },
      
      // Salon theme typography
      fontFamily: {
        'salon': 'var(--font-family-base)',
      },
      
      fontSize: {
        'salon-base': 'var(--fs-base)',
      },
      
      lineHeight: {
        'salon': 'var(--line-height-base)',
      },
      
      // Salon theme radius
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        'salon': 'var(--radius-md)',
      },
      
      // Salon theme shadows
      boxShadow: {
        'salon-sm': 'var(--shadow-sm)',
      },
      
      // Animation and transitions for theme switching
      transitionDuration: {
        'theme': '200ms',
      },
      
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'theme-transition': {
          from: { opacity: '0.8' },
          to: { opacity: '1' },
        },
      },
      
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'theme-switch': 'theme-transition 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
