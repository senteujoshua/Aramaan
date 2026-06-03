/* Tailwind CDN runtime config — Armaan "Warm Heritage Modern" design system.
   Loaded immediately after the Tailwind CDN <script> on every page. */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        "primary": "#9e3d00",
        "on-primary": "#ffffff",
        "primary-container": "#c64f00",
        "primary-fixed-dim": "#ffb595",
        "on-primary-fixed": "#351000",
        "clay-earth": "#a04000",
        "charcoal-accent": "#1a1a1a",
        "secondary": "#635e53",
        "on-surface": "#191c1d",
        "on-surface-variant": "#594238",
        "surface": "#f8f9fa",
        "surface-variant": "#e1e3e4",
        "surface-container": "#edeeef",
        "surface-container-high": "#e7e8e9",
        "surface-container-highest": "#e1e3e4",
        "surface-container-lowest": "#ffffff",
        "outline": "#8c7166",
        "outline-variant": "#e0c0b2",
        "inverse-surface": "#2e3132",
        "ivory-base": "#faf9f6",
        "gold": "#c9a227",
        "error": "#ba1a1a",
      },
      fontFamily: {
        serif: ["EB Garamond", "Georgia", "serif"],
        sans: ["Hanken Grotesk", "system-ui", "sans-serif"],
      },
      maxWidth: { "container": "1200px" },
      spacing: { "gutter": "24px" },
      borderRadius: { DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem" },
    },
  },
};
