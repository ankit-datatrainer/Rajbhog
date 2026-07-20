/* ==========================================================================
   Rajbhog — shared Tailwind design system
   Loaded after the Tailwind CDN on every page so all pages share one theme.
   Palette: warm maroon + cream (premium mithai house), Rajbhog yellow accent.
   ========================================================================== */
tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#4f1100",
        "primary-container": "#751e00",
        "secondary": "#a53c16",
        "on-primary": "#ffffff",
        "background": "#fff8f3",
        "surface": "#fff8f3",
        "surface-cream": "#FFF9F3",
        "surface-container": "#f8ecde",
        "surface-container-low": "#fef2e4",
        "surface-container-high": "#f2e6d9",
        "surface-container-highest": "#ece1d3",
        "surface-container-lowest": "#ffffff",
        "on-surface": "#201b13",
        "on-surface-variant": "#57423c",
        "outline": "#8a726b",
        "outline-variant": "#dec0b8",
        "pure-white": "#FFFFFF",
        "error": "#ba1a1a",
        /* Rajbhog brand accent */
        "brand-yellow": "#F8B61C",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
      spacing: {
        "container-max": "1280px",
        "section-gap": "80px",
        "margin-mobile": "20px",
        "margin-desktop": "64px",
        "gutter": "24px",
      },
      maxWidth: {
        "container-max": "1280px",
      },
      fontFamily: {
        sans: ["Hanken Grotesk", "system-ui", "sans-serif"],
      },
      fontSize: {
        "label-sm": ["12px", { lineHeight: "1.2", fontWeight: "500" }],
        "label-md": ["14px", { lineHeight: "1.2", letterSpacing: "0.05em", fontWeight: "600" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-sm": ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-md": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "display-lg-mobile": ["36px", { lineHeight: "1.1", fontWeight: "700" }],
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
      },
    },
  },
};
