import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FCFAF7",
          100: "#FAF7F2",
          200: "#F4EFE6",
          300: "#EBE3D5",
          400: "#DFD4C2",
          500: "#D1C2AB",
        },
        warm: {
          bg: "#FAF7F2",
          card: "#FFFFFF",
          cardHover: "#FCFAF7",
          border: "#E9E2D8",
          borderHover: "#D6CBBF",
          muted: "#F4EFE6",
          charcoal: "#2C2623",
          heading: "#1A1513",
          gray: "#786F6A",
          lightGray: "#A39993",
        },
        terracotta: {
          50: "#FAF2F0",
          100: "#F4E2DC",
          200: "#E9C5B9",
          300: "#DD9E8A",
          400: "#D37B60",
          500: "#C86D51",
          600: "#B3573C",
          700: "#94442D",
        },
        amberWarm: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          500: "#D97706",
          600: "#B45309",
        },
        sage: {
          50: "#F4F7F4",
          100: "#E3EBE3",
          500: "#688B68",
          600: "#527152",
        }
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'warm-sm': '0 2px 8px -2px rgba(44, 38, 35, 0.04), 0 1px 3px -1px rgba(44, 38, 35, 0.02)',
        'warm-md': '0 8px 24px -4px rgba(44, 38, 35, 0.06), 0 2px 6px -2px rgba(44, 38, 35, 0.04)',
        'warm-lg': '0 16px 32px -6px rgba(44, 38, 35, 0.08), 0 4px 12px -2px rgba(44, 38, 35, 0.04)',
        'warm-inner': 'inset 0 2px 4px 0 rgba(44, 38, 35, 0.04)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
        mono: ['Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
