---
name: SecureNominee
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#464555'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#712ae2'
  on-secondary: '#ffffff'
  secondary-container: '#8a4cfc'
  on-secondary-container: '#fffbff'
  tertiary: '#004d70'
  on-tertiary: '#ffffff'
  tertiary-container: '#006693'
  on-tertiary-container: '#b8e0ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#c9e6ff'
  tertiary-fixed-dim: '#89ceff'
  on-tertiary-fixed: '#001e2f'
  on-tertiary-fixed-variant: '#004c6e'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-md:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  container-max: 1440px
  gutter: 24px
---

## Brand & Style
The design system for this platform focuses on **Precision, Trust, and Authority**. As a centralized enterprise SaaS for nominee management, the visual language must bridge the gap between high-stakes fintech reliability and modern administrative efficiency.

The chosen style is **Corporate / Modern** with a focus on high-clarity information density. It utilizes a refined SaaS dashboard aesthetic characterized by:
- **Modular Architecture:** Content is organized into distinct, rounded cards to separate complex data streams.
- **Subtle Depth:** Depth is used sparingly to indicate hierarchy, favoring tonal layering over heavy shadows.
- **Functional Professionalism:** A balanced use of whitespace ensures that even data-heavy tables remain legible and approachable for long-duration tasks.
- **Trust-Oriented Accents:** A sophisticated palette of indigo and violet suggests innovation while maintaining a traditional enterprise "blue" foundation.

## Colors
The color palette is engineered for high-compliance environments where status and hierarchy are paramount.

### Light Mode
- **Surfaces:** Pure white (#FFFFFF) is used for primary cards and content areas to maximize contrast, while a soft gray (#F9FAFB) provides a neutral staging ground for the background.
- **Accents:** Indigo (#4F46E5) serves as the primary action color. Violet (#7C3AED) is used for secondary actions and data visualization to provide a modern "fintech" edge.

### Dark Mode
- **Surfaces:** Deep charcoal (#0F172A) acts as the base, with slate (#1E293B) forming the elevated card layers.
- **Contrast:** Accents are shifted slightly towards higher vibrance to maintain AA/AAA accessibility standards against dark backgrounds.

### Semantic Colors
- **Success:** Emerald-600 for active nominee statuses.
- **Warning:** Amber-500 for pending verifications.
- **Error:** Rose-600 for failed security checks or expired documents.

## Typography
The typography system uses a tri-font approach to balance personality, readability, and technical precision.

1.  **Hanken Grotesk (Headlines):** A contemporary sans-serif that provides a sharp, professional look for titles and dashboard headers.
2.  **Inter (Body):** The industry standard for SaaS legibility. Used for all core content, form labels, and long-form text.
3.  **JetBrains Mono (Data/Labels):** Used for status badges, IDs, timestamps, and small metadata labels to evoke a sense of security and technical accuracy.

**Scaling:**
Headlines scale down by roughly 25% on mobile devices. Body text remains consistent at 16px (md) for optimal legibility across all touchpoints.

## Layout & Spacing
This design system utilizes a **12-column fluid grid** with fixed maximum constraints for desktop viewing to prevent line lengths from becoming unreadable.

- **Desktop (1280px+):** 12 columns, 24px gutters, 32px side margins. Sidebar is fixed at 280px.
- **Tablet (768px - 1279px):** 8 columns, 16px gutters, 24px side margins. Sidebar collapses to icons or hides behind a burger menu.
- **Mobile (Under 767px):** 4 columns, 16px gutters, 16px side margins. Layout reflows to a single column.

**Spacing Rhythm:**
An 8px-based linear scale is used for all layout components, while a 4px "half-step" is reserved for tight internal component spacing (e.g., icon-to-text within a button).

## Elevation & Depth
Hierarchy is established through **Tonal Layering** and **Soft Ambient Shadows**.

- **Level 0 (Background):** Used for the main canvas. Light Gray in light mode, Deep Charcoal in dark mode.
- **Level 1 (Cards/Sidebar):** Raised from the background using a subtle border (1px) and a low-opacity shadow (4% alpha in light, 12% in dark). This is the primary container for data tables and forms.
- **Level 2 (Modals/Popovers):** Higher elevation using a more diffused shadow (12% alpha) and a backdrop blur (8px) to focus the user’s attention on the interaction.
- **Level 3 (Active States):** Buttons and active sidebar items use a slight inner-glow or a distinct color fill rather than extreme shadows to maintain a flat, modern aesthetic.

## Shapes
The shape language is consistently **Rounded**, communicating accessibility and modern SaaS standards.

- **Standard Components:** Buttons, inputs, and small widgets use a `0.5rem` (8px) radius.
- **Large Components:** Cards and main content containers use `1rem` (16px) for a soft, structured feel.
- **Special Components:** Search bars and status "pills" use a fully rounded (pill-shaped) radius to distinguish them from actionable containers.
- **Borders:** A consistent 1px stroke is used on cards and inputs to define boundaries without relying solely on shadows.

## Components

### Buttons & Inputs
- **Primary Button:** Filled Indigo (#4F46E5) with white text. 8px border radius. Subtle hover state: darken 10%.
- **Secondary Button:** Ghost style with an Indigo border and transparent background.
- **Input Fields:** 1px Slate-200 border, 8px radius. On focus, the border transitions to Primary Indigo with a 2px soft outer glow.

### Sidebar Navigation
- **Default State:** Transparent background, Neutral-500 text.
- **Active State:** Light Indigo background (tinted), Primary Indigo text, and a 4px vertical "indicator" bar on the left edge.
- **Icons:** 20px optical size, consistent stroke weight.

### Data Tables
- **Header:** Light Gray background with JetBrains Mono labels in uppercase.
- **Rows:** Alternating "zebra" stripes are avoided; instead, use 1px horizontal dividers.
- **Status Badges:** Use the "Pill" shape. Backgrounds are high-transparency versions of the semantic color (e.g., 10% Emerald green) with full-opacity text.

### Cards
- **Structure:** 16px internal padding (MD) for small cards, 24px (LG) for main dashboard widgets.
- **Header:** Include a bottom-border separator if the card contains a list or table.

### Search & Modals
- **Search Bar:** Pill-shaped, leading magnifying glass icon, keyboard shortcut hint (`⌘K`) on the right side in JetBrains Mono.
- **Modals:** Centered, 600px max-width, 16px radius, with a blurred backdrop to maintain context without distraction.