/**
 * ================================================================================
 * File: tailwind.config.js
 * Author: ADM (Abhishek Darsh Manar) 2025 Fall - Software Engineering (CSCI-3428-1)
 * Updated: Hafsa Zubair (Team Init) Fall 2026 - display modes and client colour rules
 * Description: Tailwind CSS configuration with custom breakpoints, colors,
 * and dark mode class-based styling for the conservation website.
 *
 * Client guidelines applied here (see "Woodland Guidelines"):
 *  - Text is never bold: every font weight renders as normal (400).
 *  - Calibri, sans serif, single spaced, leaning towards a larger font size.
 *  - No red or green, no neon, and 100% consistent button colours: the old
 *    green (emerald/green/teal/lime) and red (red/rose) scales all point to
 *    ONE calm blue "accent" scale. Existing classes such as bg-emerald-600
 *    and bg-red-600 therefore render the same blue. For new code, use the
 *    accent-* classes (e.g. bg-accent-600) instead of emerald or red.
 * Text colours for light mode (black) and dark mode (pale yellow) live in
 * src/appearance/theme.css.
 * ================================================================================
 */

// One calm, non-neon blue used for every button, link highlight and accent.
const accent = {
  50: "#f0f5fa",
  100: "#dce7f2",
  200: "#bacfe5",
  300: "#8fb0d3",
  400: "#6490bf",
  500: "#335d8c", // same as 600 so every button is exactly the same blue
  600: "#335d8c",
  700: "#2a4b72",
  800: "#233d5d",
  900: "#1d324c",
  950: "#132133",
};

// Every weight name maps to normal, so no text on the site is bold.
const normalWeight = {
  thin: "400",
  extralight: "400",
  light: "400",
  normal: "400",
  medium: "400",
  semibold: "400",
  bold: "400",
  extrabold: "400",
  black: "400",
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan these paths for Tailwind class usage (tree-shaking unused styles)
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    // Custom breakpoints matching design system
    screens: {
      sm: '640px',
      md: '720px', // Custom breakpoint for navigation layout
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1700px',
    },
    fontWeight: normalWeight,
    fontFamily: {
      // Carlito is a free font with the same shape as Calibri (used on Mac/Linux)
      sans: ['Calibri', 'Carlito', '"Segoe UI"', 'Arial', 'sans-serif'],
    },
    // One step larger than Tailwind's defaults, with single (1.2) line spacing
    fontSize: {
      xs: ['0.875rem', { lineHeight: '1.2' }],
      sm: ['1rem', { lineHeight: '1.2' }],
      base: ['1.125rem', { lineHeight: '1.2' }],
      lg: ['1.25rem', { lineHeight: '1.2' }],
      xl: ['1.375rem', { lineHeight: '1.2' }],
      '2xl': ['1.625rem', { lineHeight: '1.2' }],
      '3xl': ['2rem', { lineHeight: '1.15' }],
      '4xl': ['2.5rem', { lineHeight: '1.1' }],
      '5xl': ['3rem', { lineHeight: '1.1' }],
      '6xl': ['3.75rem', { lineHeight: '1.05' }],
    },
    extend: {
      // Custom color palette for conservation theme
      colors: {
        darkBlue: '#001f3f',
        darkerBlue: '#00122a',
        darkBrown: '#4B2E16',
        accent,
        // Client rule: no red or green. These all render as the accent blue.
        emerald: accent,
        green: accent,
        teal: accent,
        lime: accent,
        red: accent,
        rose: accent,
      },
    },
  },
  variants: {
    extend: {
      // Enable dark mode variants for background colors
      backgroundColor: ['dark'],
    },
  },
  plugins: [],
  // Use class-based dark mode (toggle via body class)
  darkMode: 'class',
};
