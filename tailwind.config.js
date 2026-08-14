/** @type {import('tailwindcss').Config} */
// All colors are driven by CSS variables set per active theme (see src/lib/themes.js).
// Colors use the `rgb(var(--x-rgb) / <alpha-value>)` form so Tailwind opacity
// modifiers (e.g. bg-aqua/40, border-hairline/60) work across every theme.
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			// shadcn/ui semantic tokens -> theme variables
  			background: 'rgb(var(--bg-rgb) / <alpha-value>)',
  			foreground: 'rgb(var(--text-rgb) / <alpha-value>)',
  			card: {
  				DEFAULT: 'rgb(var(--panel-rgb) / <alpha-value>)',
  				foreground: 'rgb(var(--text-rgb) / <alpha-value>)'
  			},
  			popover: {
  				DEFAULT: 'rgb(var(--panel-rgb) / <alpha-value>)',
  				foreground: 'rgb(var(--text-rgb) / <alpha-value>)'
  			},
  			primary: {
  				DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
  				foreground: 'rgb(var(--bg-rgb) / <alpha-value>)'
  			},
  			secondary: {
  				DEFAULT: 'rgb(var(--panel-rgb) / <alpha-value>)',
  				foreground: 'rgb(var(--text-rgb) / <alpha-value>)'
  			},
  			muted: {
  				DEFAULT: 'rgb(var(--panel-rgb) / <alpha-value>)',
  				foreground: 'rgb(var(--muted-rgb) / <alpha-value>)'
  			},
  			accent: {
  				DEFAULT: 'rgb(var(--border-rgb) / <alpha-value>)',
  				foreground: 'rgb(var(--text-rgb) / <alpha-value>)'
  			},
  			destructive: {
  				DEFAULT: 'hsl(0 72% 51%)',
  				foreground: 'hsl(0 0% 98%)'
  			},
  			border: 'rgb(var(--border-rgb) / <alpha-value>)',
  			input: 'rgb(var(--border-rgb) / <alpha-value>)',
  			ring: 'rgb(var(--accent-rgb) / <alpha-value>)',
  			// portfolio semantic aliases used throughout the site
  			aqua: 'rgb(var(--accent-rgb) / <alpha-value>)',
  			'aqua-2': 'rgb(var(--accent2-rgb) / <alpha-value>)',
  			'on-accent': 'rgb(var(--on-accent-rgb) / <alpha-value>)',
  			ink: 'rgb(var(--bg-rgb) / <alpha-value>)',
  			surface: 'rgb(var(--panel-rgb) / <alpha-value>)',
  			hairline: 'rgb(var(--border-rgb) / <alpha-value>)',
  			'ink-text': 'rgb(var(--text-rgb) / <alpha-value>)',
  			'ink-muted': 'rgb(var(--muted-rgb) / <alpha-value>)',
  			chart: {
  				'1': 'rgb(var(--accent-rgb) / <alpha-value>)',
  				'2': 'rgb(var(--accent2-rgb) / <alpha-value>)',
  				'3': 'rgb(var(--muted-rgb) / <alpha-value>)',
  				'4': 'rgb(var(--text-rgb) / <alpha-value>)',
  				'5': 'rgb(var(--border-rgb) / <alpha-value>)'
  			}
  		},
  		fontFamily: {
  			heading: ['var(--font-heading)'],
  			body: ['var(--font-body)'],
  			display: ['var(--font-heading)'],
  			mono: ['var(--font-mono)']
  		},
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
