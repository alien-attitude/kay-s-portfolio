/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          DEFAULT: '#FCE7ED',
          50: '#FFF5F8',
          100: '#FCE7ED',
          200: '#F8CFDC',
          300: '#F3B4C8',
        },
        rose: {
          DEFAULT: '#E87595',
          dark: '#D65E80',
          light: '#F596B0',
          muted: '#F5C1CE',
        },
        ivory: {
          DEFAULT: '#FFFBF8',
          surface: '#FFF7F2',
        },
        charcoal: {
          DEFAULT: '#29252A',
          muted: '#4F4850',
          soft: '#6E6670',
        },
        mauve: {
          DEFAULT: '#82757B',
          light: '#A3969C',
          border: '#E8DFE3',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(41, 37, 42, 0.05)',
        'soft-lg': '0 10px 30px -4px rgba(41, 37, 42, 0.08)',
        'soft-xl': '0 20px 40px -8px rgba(232, 117, 149, 0.15)',
        'card-hover': '0 12px 28px -4px rgba(232, 117, 149, 0.18)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
