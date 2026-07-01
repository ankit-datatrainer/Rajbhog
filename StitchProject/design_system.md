---
name: Warm & Organic Restaurant System
colors:
  surface: '#f9f9f6'
  surface-dim: '#dadad7'
  surface-bright: '#f9f9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f1'
  surface-container: '#eeeeeb'
  surface-container-high: '#e8e8e5'
  surface-container-highest: '#e2e3e0'
  on-surface: '#1a1c1b'
  on-surface-variant: '#504533'
  inverse-surface: '#2f312f'
  inverse-on-surface: '#f1f1ee'
  outline: '#827561'
  outline-variant: '#d4c4ad'
  surface-tint: '#7b5800'
  primary: '#7b5800'
  on-primary: '#ffffff'
  primary-container: '#f9b820'
  on-primary-container: '#694b00'
  inverse-primary: '#fdbb24'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#625f4f'
  on-tertiary: '#ffffff'
  tertiary-container: '#c8c3b0'
  on-tertiary-container: '#535042'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdea6'
  primary-fixed-dim: '#fdbb24'
  on-primary-fixed: '#271900'
  on-primary-fixed-variant: '#5d4200'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e8e2cf'
  tertiary-fixed-dim: '#ccc6b4'
  on-tertiary-fixed: '#1e1c10'
  on-tertiary-fixed-variant: '#4a4739'
  background: '#f9f9f6'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e0'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  section-gap-desktop: 120px
  section-gap-mobile: 64px
  container-max-width: 1200px
  gutter: 24px
  margin-mobile: 20px
---

## Brand & Style

The brand personality is welcoming, appetizing, and approachable. It targets a modern audience looking for both comfort and culinary quality. The design style is **Modern Organic Minimalism**, characterized by high-clarity layouts, generous white space, and soft, rounded geometry that mimics the natural shapes found in food and dining.

Key visual pillars include:
- **Warmth:** Through a primary sun-drenched yellow that evokes energy and appetite.
- **Clarity:** Using clean, high-contrast typography and a neutral off-white background to let food photography shine.
- **Friendliness:** Utilizing soft radii and pill-shaped elements to create a safe, inviting interface.

## Colors

The palette is centered around a vibrant primary yellow that acts as the energetic core of the interface. This is balanced by a sophisticated near-black for text and primary branding, ensuring high legibility and a modern feel.

- **Primary:** A warm, saturated yellow used for highlights, primary actions, and brand-defining organic shapes.
- **Secondary:** A deep charcoal/black used for maximum contrast in typography and iconography.
- **Tertiary:** A very light, buttery cream used for subtle backgrounds or card surfaces to maintain warmth without the harshness of pure white.
- **Neutral:** A clean, slightly warm off-white used for the main page background to prevent eye strain and support the "organic" aesthetic.

## Typography

This design system uses **Plus Jakarta Sans** across all levels. This font family provides a soft, rounded geometric structure that perfectly aligns with the friendly and modern restaurant aesthetic.

Headlines should utilize the "ExtraBold" weight to create a strong visual hierarchy, while body copy remains "Regular" for optimal readability. Use a slight negative letter-spacing on display sizes to create a "tight," professional editorial look. Contrast is further enhanced by using the primary yellow to highlight single, important words within headlines.

## Layout & Spacing

The system follows a **Fluid Grid** model with a focus on expansive vertical breathing room between sections.

- **Grid:** 12-column layout for desktop with 24px gutters.
- **Breathing Room:** Large sections are separated by significant whitespace to emphasize the "clean" aspect of the brand.
- **Organic Alignment:** Elements often break the strict grid with organic, blob-like background shapes that sit behind product photography, creating depth.
- **Responsive Behavior:** On mobile, content reflows into a single column. Horizontal scrolling "carousels" should be used for item cards (like "Most Popular Food") to keep the vertical height manageable.

## Elevation & Depth

Visual hierarchy is primarily achieved through **Tonal Layers** and **Ambient Shadows**, rather than heavy borders or flat fills.

- **Surfaces:** Use the Tertiary color (cream) for cards and secondary sections to create a soft distinction from the main background.
- **Shadows:** Only used on active elements or featured cards (e.g., the "Why Choose Us" cards). Shadows must be extremely soft, using a large blur radius (20-40px) and a low-opacity tint of the primary color or a neutral grey to maintain the "clean" aesthetic.
- **Depth:** Background "blob" shapes in the primary yellow color should be placed on a lower z-index than product photos to create a 2.5D layered effect.

## Shapes

The shape language is the defining characteristic of this design system. It avoids sharp corners entirely in favor of an **organic, approachable geometry.**

- **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
- **Organic Blobs:** Large decorative background elements should use highly irregular, custom SVG paths with extreme radii (non-uniform) to mimic natural spills or plates.
- **Featured Cards:** Use a larger radius (1rem to 1.5rem) to signify importance and softness.

## Components

### Buttons
- **Primary:** Pill-shaped, solid primary yellow background with secondary (dark) text. No border.
- **Secondary:** Pill-shaped, transparent background with a thin secondary-color border or simple text with a trailing arrow icon.

### Cards
- **Food Item Cards:** White or off-white background with a large top radius (1rem). Product imagery should be high-resolution with a slight overflow or custom background shape.
- **Feature Cards:** Centered content with small icons on circular primary-colored backgrounds.

### Inputs
- **Text Fields:** Subtle light-grey border or soft-cream background. Placeholder text should be in a lighter shade of the secondary color. High roundedness (0.5rem).

### Navigation
- **Header:** Transparent background initially, becoming a blurred off-white on scroll. Navigation links use `label-lg` typography with the primary yellow used only for the "Active" state.

### Interactive Elements
- **Ratings:** 5-star icons in primary yellow.
- **Price Tags:** Bold weights in the secondary color, placed prominently but cleanly near the item name.
