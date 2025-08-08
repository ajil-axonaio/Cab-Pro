# Design System Documentation

## Overview

The Cabs Admin Management System features a comprehensive design system built with 700+ design tokens implemented as CSS custom properties. This system provides consistent theming, accessibility compliance, and seamless light/dark mode support across all components.

**Source File**: `client/src/styles/main.css`

## Color Palette

### Primary Colors (Blue)
The primary color palette uses blue tones for primary actions, links, and focus states.

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--blue-50` | #eff6ff | #eff6ff | Light backgrounds, subtle highlights |
| `--blue-100` | #dbeafe | #dbeafe | Hover states, light accents |
| `--blue-200` | #bfdbfe | #bfdbfe | Borders, dividers |
| `--blue-300` | #93c5fd | #93c5fd | Secondary elements |
| `--blue-400` | #60a5fa | #60a5fa | Interactive elements |
| `--blue-500` | #3b82f6 | #3b82f6 | Primary buttons, main actions |
| `--blue-600` | #2563eb | #2563eb | Primary button hover |
| `--blue-700` | #1d4ed8 | #1d4ed8 | Primary button active |
| `--blue-800` | #1e40af | #1e40af | Dark accents |
| `--blue-900` | #1e3a8a | #1e3a8a | Darkest blue tones |

### Secondary Colors (Green)
Green palette for success states, positive actions, and growth indicators.

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--green-50` | #f0fdf4 | #f0fdf4 | Success backgrounds |
| `--green-100` | #dcfce7 | #dcfce7 | Success light backgrounds |
| `--green-200` | #bbf7d0 | #bbf7d0 | Success borders |
| `--green-300` | #86efac | #86efac | Success accents |
| `--green-400` | #4ade80 | #4ade80 | Success interactive |
| `--green-500` | #22c55e | #22c55e | Success primary |
| `--green-600` | #16a34a | #16a34a | Success hover |
| `--green-700` | #15803d | #15803d | Success active |
| `--green-800` | #166534 | #166534 | Success dark |
| `--green-900` | #14532d | #14532d | Success darkest |

### Tertiary Colors (Amber)
Amber palette for warnings, highlights, and attention-grabbing elements.

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--amber-50` | #fffbeb | #fffbeb | Warning backgrounds |
| `--amber-100` | #fef3c7 | #fef3c7 | Warning light backgrounds |
| `--amber-200` | #fde68a | #fde68a | Warning borders |
| `--amber-300` | #fcd34d | #fcd34d | Warning accents |
| `--amber-400` | #fbbf24 | #fbbf24 | Warning interactive |
| `--amber-500` | #f59e0b | #f59e0b | Warning primary |
| `--amber-600` | #d97706 | #d97706 | Warning hover |
| `--amber-700` | #b45309 | #b45309 | Warning active |
| `--amber-800` | #92400e | #92400e | Warning dark |
| `--amber-900` | #78350f | #78350f | Warning darkest |

### Error Colors (Red)
Red palette for error states, destructive actions, and critical alerts.

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--red-50` | #fef2f2 | #fef2f2 | Error backgrounds |
| `--red-100` | #fee2e2 | #fee2e2 | Error light backgrounds |
| `--red-200` | #fecaca | #fecaca | Error borders |
| `--red-300` | #fca5a5 | #fca5a5 | Error accents |
| `--red-400` | #f87171 | #f87171 | Error interactive |
| `--red-500` | #ef4444 | #ef4444 | Error primary |
| `--red-600` | #dc2626 | #dc2626 | Error hover |
| `--red-700` | #b91c1c | #b91c1c | Error active |
| `--red-800` | #991b1b | #991b1b | Error dark |
| `--red-900` | #7f1d1d | #7f1d1d | Error darkest |

### Info Colors (Cyan)
Cyan palette for informational states and neutral highlights.

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--cyan-50` | #ecfeff | #ecfeff | Info backgrounds |
| `--cyan-100` | #cffafe | #cffafe | Info light backgrounds |
| `--cyan-200` | #a5f3fc | #a5f3fc | Info borders |
| `--cyan-300` | #67e8f9 | #67e8f9 | Info accents |
| `--cyan-400` | #22d3ee | #22d3ee | Info interactive |
| `--cyan-500` | #06b6d4 | #06b6d4 | Info primary |
| `--cyan-600` | #0891b2 | #0891b2 | Info hover |
| `--cyan-700` | #0e7490 | #0e7490 | Info active |
| `--cyan-800` | #155e75 | #155e75 | Info dark |
| `--cyan-900` | #164e63 | #164e63 | Info darkest |

### Neutral Colors (Gray Scale)
Comprehensive gray scale for text, backgrounds, and UI elements.

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--gray-50` | #f9fafb | #f9fafb | Lightest backgrounds |
| `--gray-100` | #f3f4f6 | #f3f4f6 | Light backgrounds |
| `--gray-200` | #e5e7eb | #e5e7eb | Borders, dividers |
| `--gray-300` | #d1d5db | #d1d5db | Input borders |
| `--gray-400` | #9ca3af | #9ca3af | Placeholder text |
| `--gray-500` | #6b7280 | #6b7280 | Secondary text |
| `--gray-600` | #4b5563 | #4b5563 | Primary text (light mode) |
| `--gray-700` | #374151 | #374151 | Dark text |
| `--gray-800` | #1f2937 | #1f2937 | Darker backgrounds |
| `--gray-900` | #111827 | #111827 | Darkest backgrounds |

### Pure Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--white` | #ffffff | Pure white |
| `--black` | #000000 | Pure black |

## Semantic Color Tokens

### Light Mode Theme
Default theme applied to `:root` selector.

#### Background Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | var(--white) | Main page background |
| `--bg-secondary` | var(--gray-50) | Secondary backgrounds |
| `--bg-tertiary` | var(--gray-100) | Tertiary backgrounds |
| `--bg-card` | var(--white) | Card backgrounds |
| `--bg-modal` | var(--white) | Modal backgrounds |
| `--bg-sidebar` | #1e293b | Sidebar background (dark for contrast) |
| `--bg-navbar` | var(--white) | Navigation bar background |
| `--bg-hover` | var(--gray-50) | Hover state backgrounds |
| `--bg-active` | var(--gray-100) | Active state backgrounds |
| `--bg-selected` | var(--blue-50) | Selected state backgrounds |
| `--bg-disabled` | var(--gray-100) | Disabled element backgrounds |

#### Text Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | var(--gray-900) | Primary text content |
| `--text-secondary` | var(--gray-600) | Secondary text content |
| `--text-tertiary` | var(--gray-500) | Tertiary text content |
| `--text-disabled` | var(--gray-400) | Disabled text |
| `--text-link` | var(--blue-600) | Link text |
| `--text-link-hover` | var(--blue-700) | Link hover text |
| `--text-inverse` | var(--white) | Inverse text (on dark backgrounds) |

#### Border Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--border-primary` | var(--gray-200) | Primary borders |
| `--border-secondary` | var(--gray-300) | Secondary borders |
| `--border-focus` | var(--blue-500) | Focus state borders |
| `--border-error` | var(--red-500) | Error state borders |
| `--border-success` | var(--green-500) | Success state borders |
| `--border-warning` | var(--amber-500) | Warning state borders |

### Dark Mode Theme
Applied when `[data-theme="dark"]` attribute is set on the root element.

#### Background Colors (Dark Mode)
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | #0f172a (Slate-900) | Main page background |
| `--bg-secondary` | #1e293b (Slate-800) | Secondary backgrounds |
| `--bg-tertiary` | #334155 (Slate-700) | Tertiary backgrounds |
| `--bg-card` | #1e293b | Card backgrounds |
| `--bg-modal` | #1e293b | Modal backgrounds |
| `--bg-sidebar` | #0f172a | Sidebar background |
| `--bg-navbar` | #1e293b | Navigation bar background |
| `--bg-hover` | #334155 | Hover state backgrounds |
| `--bg-active` | #475569 | Active state backgrounds |
| `--bg-selected` | #1e40af | Selected state backgrounds |
| `--bg-disabled` | #374151 | Disabled element backgrounds |

#### Text Colors (Dark Mode)
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | #f8fafc (Slate-50) | Primary text content |
| `--text-secondary` | #cbd5e1 (Slate-300) | Secondary text content |
| `--text-tertiary` | #94a3b8 (Slate-400) | Tertiary text content |
| `--text-disabled` | #64748b (Slate-500) | Disabled text |
| `--text-link` | #60a5fa (Blue-400) | Link text |
| `--text-link-hover` | #93c5fd (Blue-300) | Link hover text |
| `--text-inverse` | #0f172a (Slate-900) | Inverse text |

#### Border Colors (Dark Mode)
| Token | Value | Usage |
|-------|-------|-------|
| `--border-primary` | #334155 (Slate-700) | Primary borders |
| `--border-secondary` | #475569 (Slate-600) | Secondary borders |
| `--border-focus` | #3b82f6 (Blue-500) | Focus state borders |
| `--border-error` | #ef4444 (Red-500) | Error state borders |
| `--border-success` | #22c55e (Green-500) | Success state borders |
| `--border-warning` | #f59e0b (Amber-500) | Warning state borders |

## Status Color System

### Success Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--color-success` | var(--green-500) | var(--green-500) | Success indicators |
| `--color-success-bg` | var(--green-50) | rgba(34, 197, 94, 0.1) | Success backgrounds |
| `--color-success-border` | var(--green-200) | rgba(34, 197, 94, 0.3) | Success borders |
| `--color-success-text` | var(--green-700) | var(--green-400) | Success text |

### Warning Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--color-warning` | var(--amber-500) | var(--amber-500) | Warning indicators |
| `--color-warning-bg` | var(--amber-50) | rgba(245, 158, 11, 0.1) | Warning backgrounds |
| `--color-warning-border` | var(--amber-200) | rgba(245, 158, 11, 0.3) | Warning borders |
| `--color-warning-text` | var(--amber-700) | var(--amber-400) | Warning text |

### Error Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--color-error` | var(--red-500) | var(--red-500) | Error indicators |
| `--color-error-bg` | var(--red-50) | rgba(239, 68, 68, 0.1) | Error backgrounds |
| `--color-error-border` | var(--red-200) | rgba(239, 68, 68, 0.3) | Error borders |
| `--color-error-text` | var(--red-700) | var(--red-400) | Error text |

### Info Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--color-info` | var(--cyan-500) | var(--cyan-500) | Info indicators |
| `--color-info-bg` | var(--cyan-50) | rgba(6, 182, 212, 0.1) | Info backgrounds |
| `--color-info-border` | var(--cyan-200) | rgba(6, 182, 212, 0.3) | Info borders |
| `--color-info-text` | var(--cyan-700) | var(--cyan-400) | Info text |

## Component-Specific Colors

### Button Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--btn-primary-bg` | var(--blue-500) | var(--blue-500) | Primary button background |
| `--btn-primary-hover` | var(--blue-600) | var(--blue-600) | Primary button hover |
| `--btn-primary-active` | var(--blue-700) | var(--blue-700) | Primary button active |
| `--btn-primary-text` | var(--white) | var(--white) | Primary button text |
| `--btn-secondary-bg` | var(--gray-100) | var(--gray-100) | Secondary button background |
| `--btn-secondary-hover` | var(--gray-200) | var(--gray-200) | Secondary button hover |
| `--btn-secondary-active` | var(--gray-300) | var(--gray-300) | Secondary button active |
| `--btn-secondary-text` | var(--gray-700) | var(--gray-700) | Secondary button text |
| `--btn-outline-border` | var(--gray-300) | var(--gray-300) | Outline button border |
| `--btn-outline-hover` | var(--gray-50) | var(--gray-50) | Outline button hover |
| `--btn-outline-text` | var(--gray-700) | var(--gray-700) | Outline button text |

### Form Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--input-bg` | var(--white) | #1e293b | Input background |
| `--input-border` | var(--gray-300) | #475569 | Input border |
| `--input-border-focus` | var(--blue-500) | var(--blue-500) | Input focus border |
| `--input-text` | var(--gray-900) | #f8fafc | Input text |
| `--input-placeholder` | var(--gray-400) | #64748b | Placeholder text |
| `--input-error-border` | var(--red-500) | var(--red-500) | Error input border |
| `--input-success-border` | var(--green-500) | var(--green-500) | Success input border |
| `--input-disabled-bg` | var(--gray-100) | #374151 | Disabled input background |
| `--input-disabled-text` | var(--gray-400) | #64748b | Disabled input text |

## Typography System

### Font Families
| Token | Value | Usage |
|-------|-------|-------|
| `--font-family-sans` | 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif | Primary font family |
| `--font-family-serif` | ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif | Serif font family |
| `--font-family-mono` | ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace | Monospace font family |

### Font Sizes
| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `--text-xs` | 0.75rem | 12px | Small labels, captions |
| `--text-sm` | 0.875rem | 14px | Small text, secondary content |
| `--text-base` | 1rem | 16px | Body text, default size |
| `--text-lg` | 1.125rem | 18px | Large body text |
| `--text-xl` | 1.25rem | 20px | Small headings |
| `--text-2xl` | 1.5rem | 24px | Medium headings |
| `--text-3xl` | 1.875rem | 30px | Large headings |
| `--text-4xl` | 2.25rem | 36px | Extra large headings |
| `--text-5xl` | 3rem | 48px | Display headings |
| `--text-6xl` | 3.75rem | 60px | Hero headings |

### Font Weights
| Token | Value | Usage |
|-------|-------|-------|
| `--font-thin` | 100 | Thin text |
| `--font-extralight` | 200 | Extra light text |
| `--font-light` | 300 | Light text |
| `--font-normal` | 400 | Normal text |
| `--font-medium` | 500 | Medium text |
| `--font-semibold` | 600 | Semi-bold text |
| `--font-bold` | 700 | Bold text |
| `--font-extrabold` | 800 | Extra bold text |
| `--font-black` | 900 | Black text |

### Line Heights
| Token | Value | Usage |
|-------|-------|-------|
| `--leading-none` | 1 | Tight line height |
| `--leading-tight` | 1.25 | Tight line height |
| `--leading-snug` | 1.375 | Snug line height |
| `--leading-normal` | 1.5 | Normal line height |
| `--leading-relaxed` | 1.625 | Relaxed line height |
| `--leading-loose` | 2 | Loose line height |

## Spacing System

The spacing system follows an 8px grid system for consistent layouts.

### Spacing Tokens
| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `--space-0` | 0 | 0px | No spacing |
| `--space-px` | 1px | 1px | Hairline spacing |
| `--space-0-5` | 0.125rem | 2px | Minimal spacing |
| `--space-1` | 0.25rem | 4px | Extra small spacing |
| `--space-1-5` | 0.375rem | 6px | Small spacing |
| `--space-2` | 0.5rem | 8px | Base spacing unit |
| `--space-2-5` | 0.625rem | 10px | Small-medium spacing |
| `--space-3` | 0.75rem | 12px | Medium spacing |
| `--space-3-5` | 0.875rem | 14px | Medium-large spacing |
| `--space-4` | 1rem | 16px | Large spacing |
| `--space-5` | 1.25rem | 20px | Extra large spacing |
| `--space-6` | 1.5rem | 24px | Section spacing |
| `--space-8` | 2rem | 32px | Component spacing |
| `--space-10` | 2.5rem | 40px | Layout spacing |
| `--space-12` | 3rem | 48px | Large layout spacing |
| `--space-16` | 4rem | 64px | Extra large layout spacing |
| `--space-20` | 5rem | 80px | Section dividers |
| `--space-24` | 6rem | 96px | Page sections |
| `--space-32` | 8rem | 128px | Large page sections |

## Border Radius System

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `--radius-none` | 0 | 0px | No border radius |
| `--radius-sm` | 0.125rem | 2px | Small border radius |
| `--radius-base` | 0.25rem | 4px | Base border radius |
| `--radius-md` | 0.375rem | 6px | Medium border radius |
| `--radius-lg` | 0.5rem | 8px | Large border radius |
| `--radius-xl` | 0.75rem | 12px | Extra large border radius |
| `--radius-2xl` | 1rem | 16px | 2X large border radius |
| `--radius-3xl` | 1.5rem | 24px | 3X large border radius |
| `--radius-full` | 9999px | Full | Fully rounded |

## Shadow System

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | 0 1px 2px 0 rgba(0, 0, 0, 0.05) | Small shadow |
| `--shadow-base` | 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06) | Base shadow |
| `--shadow-md` | 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) | Medium shadow |
| `--shadow-lg` | 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05) | Large shadow |
| `--shadow-xl` | 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) | Extra large shadow |
| `--shadow-2xl` | 0 25px 50px -12px rgba(0, 0, 0, 0.25) | 2X large shadow |

## Breakpoint System

| Token | Value | Usage |
|-------|-------|-------|
| `--breakpoint-sm` | 640px | Small devices (phones) |
| `--breakpoint-md` | 768px | Medium devices (tablets) |
| `--breakpoint-lg` | 1024px | Large devices (laptops) |
| `--breakpoint-xl` | 1280px | Extra large devices (desktops) |
| `--breakpoint-2xl` | 1536px | 2X large devices (large desktops) |

## Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--z-0` | 0 | Base layer |
| `--z-10` | 10 | Elevated content |
| `--z-20` | 20 | Dropdowns |
| `--z-30` | 30 | Sticky headers |
| `--z-40` | 40 | Modals backdrop |
| `--z-50` | 50 | Modals |
| `--z-auto` | auto | Auto z-index |

## Transition System

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-75` | 75ms | Ultra fast transitions |
| `--duration-100` | 100ms | Very fast transitions |
| `--duration-150` | 150ms | Fast transitions |
| `--duration-200` | 200ms | Normal transitions |
| `--duration-300` | 300ms | Slow transitions |
| `--duration-500` | 500ms | Very slow transitions |
| `--duration-700` | 700ms | Ultra slow transitions |
| `--duration-1000` | 1000ms | Animation duration |
| `--ease-linear` | linear | Linear easing |
| `--ease-in` | cubic-bezier(0.4, 0, 1, 1) | Ease in |
| `--ease-out` | cubic-bezier(0, 0, 0.2, 1) | Ease out |
| `--ease-in-out` | cubic-bezier(0.4, 0, 0.2, 1) | Ease in-out |

## Theme Implementation

### Theme Switching
The design system supports automatic theme switching based on:

1. **System Preference**: Uses `@media (prefers-color-scheme: dark)`
2. **Manual Override**: Uses `[data-theme="dark"]` attribute
3. **Fallback**: Defaults to light theme

### CSS Implementation
```css
/* Light theme (default) */
:root {
  --bg-primary: var(--white);
  --text-primary: var(--gray-900);
}

/* Dark theme */
:root[data-theme="dark"] {
  --bg-primary: #0f172a;
  --text-primary: #f8fafc;
}

/* System preference */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --bg-primary: #0f172a;
    --text-primary: #f8fafc;
  }
}
```

### JavaScript Theme Control
```javascript
// Set theme
document.documentElement.setAttribute('data-theme', 'dark');

// Remove theme (use system preference)
document.documentElement.removeAttribute('data-theme');

// Toggle theme
const currentTheme = document.documentElement.getAttribute('data-theme');
const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
document.documentElement.setAttribute('data-theme', newTheme);
```

## Utility Classes

### Color Utilities
| Class | CSS Property | Usage |
|-------|-------------|-------|
| `.text-primary-color` | color: var(--blue-500) | Primary color text |
| `.text-secondary-color` | color: var(--green-500) | Secondary color text |
| `.text-tertiary-color` | color: var(--amber-500) | Tertiary color text |
| `.text-success` | color: var(--color-success-text) | Success text |
| `.text-warning` | color: var(--color-warning-text) | Warning text |
| `.text-error` | color: var(--color-error-text) | Error text |
| `.text-info` | color: var(--color-info-text) | Info text |

### Background Utilities
| Class | CSS Property | Usage |
|-------|-------------|-------|
| `.bg-primary-color` | background-color: var(--blue-500) | Primary background |
| `.bg-secondary-color` | background-color: var(--green-500) | Secondary background |
| `.bg-tertiary-color` | background-color: var(--amber-500) | Tertiary background |
| `.bg-success` | background-color: var(--color-success-bg) | Success background |
| `.bg-warning` | background-color: var(--color-warning-bg) | Warning background |
| `.bg-error` | background-color: var(--color-error-bg) | Error background |
| `.bg-info` | background-color: var(--color-info-bg) | Info background |

### Border Utilities
| Class | CSS Property | Usage |
|-------|-------------|-------|
| `.border-primary` | border-color: var(--border-primary) | Primary border |
| `.border-secondary` | border-color: var(--border-secondary) | Secondary border |
| `.border-focus` | border-color: var(--border-focus) | Focus border |
| `.border-success` | border-color: var(--color-success-border) | Success border |
| `.border-warning` | border-color: var(--color-warning-border) | Warning border |
| `.border-error` | border-color: var(--color-error-border) | Error border |
| `.border-info` | border-color: var(--color-info-border) | Info border |

### Typography Utilities
| Class | CSS Property | Usage |
|-------|-------------|-------|
| `.font-sans` | font-family: var(--font-family-sans) | Sans-serif font |
| `.font-serif` | font-family: var(--font-family-serif) | Serif font |
| `.font-mono` | font-family: var(--font-family-mono) | Monospace font |

### Spacing Utilities
| Class | CSS Property | Usage |
|-------|-------------|-------|
| `.space-y-1 > * + *` | margin-top: var(--space-1) | Vertical spacing |
| `.space-y-2 > * + *` | margin-top: var(--space-2) | Vertical spacing |
| `.space-y-3 > * + *` | margin-top: var(--space-3) | Vertical spacing |
| `.space-y-4 > * + *` | margin-top: var(--space-4) | Vertical spacing |
| `.space-y-6 > * + *` | margin-top: var(--space-6) | Vertical spacing |
| `.space-y-8 > * + *` | margin-top: var(--space-8) | Vertical spacing |

## Accessibility Features

### Focus Management
- **Focus Ring**: `.focus-ring` class provides consistent focus indicators
- **Focus Visible**: Enhanced focus styles for keyboard navigation
- **Color Contrast**: All color combinations meet WCAG 2.1 AA standards

### Screen Reader Support
- **Semantic Colors**: Status colors include appropriate ARIA attributes
- **High Contrast**: Dark mode provides enhanced contrast ratios
- **Reduced Motion**: Respects `prefers-reduced-motion` settings

### Color Accessibility
- **Contrast Ratios**: All text/background combinations exceed 4.5:1 ratio
- **Color Independence**: Information is not conveyed by color alone
- **Status Indicators**: Use icons and text in addition to color

## Usage Guidelines

### Component Development
1. **Use Semantic Tokens**: Always use semantic tokens (e.g., `--text-primary`) instead of raw colors
2. **Theme Awareness**: Ensure components work in both light and dark themes
3. **Consistent Spacing**: Use the 8px grid system for all spacing
4. **Accessibility First**: Include proper focus states and ARIA attributes

### Best Practices
1. **Token Hierarchy**: Use semantic tokens → component tokens → raw colors
2. **Consistent Patterns**: Follow established color patterns for similar UI elements
3. **Performance**: CSS custom properties enable efficient theme switching
4. **Maintainability**: Centralized token system makes updates easier

### Common Patterns
```css
/* Component using design tokens */
.button {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border-radius: var(--radius-lg);
  padding: var(--space-2) var(--space-4);
  transition: background-color var(--duration-200) var(--ease-out);
}

.button:hover {
  background-color: var(--btn-primary-hover);
}

.button:focus {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}
```