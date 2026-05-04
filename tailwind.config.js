/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      colors: {
        primary: "#7C3AED",      // purple (buttons, accents)
        danger: "#E05170",       // red (active sidebar, alerts)
        success: "#10B981",      // green (revenue)
        warning: "#F59E0B",      // yellow
        dark: "#1F2937",         // headings
        light: "#F3F4F6",        // background
      },

      boxShadow: {
        card: "0 2px 8px rgba(0,0,0,0.05)",
        soft: "0 4px 20px rgba(0,0,0,0.08)",
      },

      borderRadius: {
        xl2: "1rem",
      },

      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
      },

      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },

    },
  },
  plugins: [],
};