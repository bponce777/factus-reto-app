# Beautiful & Responsive Design Skill

## Purpose
This skill provides comprehensive guidance for creating beautiful, modern, and fully responsive web designs. It covers design systems, component styling, animations, accessibility, and responsive patterns that work across all devices.

## When to Use This Skill
- Creating new UI components with modern aesthetics
- Building responsive layouts and grids
- Implementing animations and micro-interactions
- Designing with accessibility in mind
- Creating cohesive color schemes and typography
- Building design systems from scratch
- Enhancing existing designs with modern touches

## Core Design Principles

### 1. The Foundation: Design Tokens

Design tokens are the atomic values of your design system. Define them first:

```css
/* src/styles/design-tokens.css */
:root {
  /* ============================================
     COLOR SYSTEM - Semantic & Accessible
     ============================================ */
  
  /* Base Colors - HSL for easy manipulation */
  --color-primary-h: 262;
  --color-primary-s: 83%;
  --color-primary-l: 58%;
  --color-primary: hsl(var(--color-primary-h) var(--color-primary-s) var(--color-primary-l));
  --color-primary-light: hsl(var(--color-primary-h) var(--color-primary-s) 68%);
  --color-primary-dark: hsl(var(--color-primary-h) var(--color-primary-s) 48%);
  
  /* Neutral Colors - For backgrounds, borders, text */
  --color-neutral-50: hsl(0 0% 98%);
  --color-neutral-100: hsl(0 0% 96%);
  --color-neutral-200: hsl(0 0% 90%);
  --color-neutral-300: hsl(0 0% 83%);
  --color-neutral-400: hsl(0 0% 64%);
  --color-neutral-500: hsl(0 0% 45%);
  --color-neutral-600: hsl(0 0% 32%);
  --color-neutral-700: hsl(0 0% 25%);
  --color-neutral-800: hsl(0 0% 15%);
  --color-neutral-900: hsl(0 0% 9%);
  --color-neutral-950: hsl(0 0% 4%);
  
  /* Semantic Colors */
  --color-success: hsl(142 76% 36%);
  --color-success-light: hsl(142 76% 46%);
  --color-warning: hsl(38 92% 50%);
  --color-warning-light: hsl(38 92% 60%);
  --color-error: hsl(0 84% 60%);
  --color-error-light: hsl(0 84% 70%);
  --color-info: hsl(199 89% 48%);
  --color-info-light: hsl(199 89% 58%);
  
  /* Background & Foreground */
  --color-background: hsl(0 0% 100%);
  --color-foreground: hsl(0 0% 9%);
  --color-muted: hsl(0 0% 96%);
  --color-muted-foreground: hsl(0 0% 45%);
  --color-card: hsl(0 0% 100%);
  --color-card-foreground: hsl(0 0% 9%);
  --color-border: hsl(0 0% 90%);
  
  /* ============================================
     SPACING SYSTEM - Consistent rhythm
     ============================================ */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  --space-32: 8rem;     /* 128px */
  
  /* ============================================
     TYPOGRAPHY SYSTEM - Modular scale
     ============================================ */
  --font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  --font-family-heading: 'Inter', var(--font-family-base);
  --font-family-mono: 'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace;
  
  /* Font Sizes - Type scale (1.25 ratio) */
  --font-size-xs: 0.75rem;      /* 12px */
  --font-size-sm: 0.875rem;     /* 14px */
  --font-size-base: 1rem;       /* 16px */
  --font-size-lg: 1.125rem;     /* 18px */
  --font-size-xl: 1.25rem;      /* 20px */
  --font-size-2xl: 1.5rem;      /* 24px */
  --font-size-3xl: 1.875rem;    /* 30px */
  --font-size-4xl: 2.25rem;     /* 36px */
  --font-size-5xl: 3rem;        /* 48px */
  --font-size-6xl: 3.75rem;     /* 60px */
  --font-size-7xl: 4.5rem;      /* 72px */
  
  /* Font Weights */
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --font-weight-extrabold: 800;
  
  /* Line Heights */
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
  --line-height-loose: 2;
  
  /* Letter Spacing */
  --letter-spacing-tight: -0.025em;
  --letter-spacing-normal: 0;
  --letter-spacing-wide: 0.025em;
  
  /* ============================================
     BORDER & RADIUS SYSTEM
     ============================================ */
  --border-width-thin: 1px;
  --border-width-medium: 2px;
  --border-width-thick: 4px;
  
  --radius-sm: 0.25rem;   /* 4px */
  --radius-md: 0.375rem;  /* 6px */
  --radius-lg: 0.5rem;    /* 8px */
  --radius-xl: 0.75rem;   /* 12px */
  --radius-2xl: 1rem;     /* 16px */
  --radius-3xl: 1.5rem;   /* 24px */
  --radius-full: 9999px;
  
  /* ============================================
     SHADOWS - Layering & depth
     ============================================ */
  --shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  --shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);
  
  /* Colored shadows for primary actions */
  --shadow-primary: 0 10px 15px -3px hsl(var(--color-primary-h) var(--color-primary-s) var(--color-primary-l) / 0.2);
  --shadow-primary-lg: 0 20px 25px -5px hsl(var(--color-primary-h) var(--color-primary-s) var(--color-primary-l) / 0.3);
  
  /* ============================================
     ANIMATION & TRANSITIONS
     ============================================ */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slower: 500ms cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Easing curves */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  
  /* ============================================
     Z-INDEX SYSTEM - Layering order
     ============================================ */
  --z-base: 0;
  --z-dropdown: 1000;
  --z-sticky: 1020;
  --z-fixed: 1030;
  --z-modal-backdrop: 1040;
  --z-modal: 1050;
  --z-popover: 1060;
  --z-tooltip: 1070;
  --z-notification: 1080;
  
  /* ============================================
     BREAKPOINTS - Mobile-first
     ============================================ */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
  
  /* Container max-widths */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  --container-2xl: 1536px;
}

/* Dark Mode Overrides */
[data-theme="dark"] {
  --color-background: hsl(0 0% 9%);
  --color-foreground: hsl(0 0% 98%);
  --color-muted: hsl(0 0% 15%);
  --color-muted-foreground: hsl(0 0% 64%);
  --color-card: hsl(0 0% 12%);
  --color-card-foreground: hsl(0 0% 98%);
  --color-border: hsl(0 0% 25%);
  
  --color-neutral-50: hsl(0 0% 9%);
  --color-neutral-100: hsl(0 0% 15%);
  --color-neutral-200: hsl(0 0% 20%);
  --color-neutral-800: hsl(0 0% 90%);
  --color-neutral-900: hsl(0 0% 96%);
  --color-neutral-950: hsl(0 0% 98%);
}
```

### 2. Responsive Layout System

**Mobile-First Approach - Always start with mobile:**

```css
/* Base styles (mobile) */
.container {
  width: 100%;
  padding-left: var(--space-4);
  padding-right: var(--space-4);
  margin-left: auto;
  margin-right: auto;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    padding-left: var(--space-6);
    padding-right: var(--space-6);
    max-width: var(--container-md);
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .container {
    padding-left: var(--space-8);
    padding-right: var(--space-8);
    max-width: var(--container-lg);
  }
}

/* Large desktop */
@media (min-width: 1280px) {
  .container {
    max-width: var(--container-xl);
  }
}
```

**Modern Grid System:**

```css
/* Responsive Grid with CSS Grid */
.grid-responsive {
  display: grid;
  gap: var(--space-6);
  
  /* Mobile: 1 column */
  grid-template-columns: 1fr;
  
  /* Tablet: 2 columns */
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  
  /* Desktop: 3 columns */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  /* Large desktop: 4 columns */
  @media (min-width: 1280px) {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Auto-fit responsive grid (automatically adjusts) */
.grid-auto-fit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: var(--space-6);
}

/* Auto-fill responsive grid (fills available space) */
.grid-auto-fill {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: var(--space-6);
}
```

**Flexbox Responsive Patterns:**

```css
/* Responsive Flex - Stack on mobile, row on desktop */
.flex-responsive {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }
}

/* Responsive Flex - Wrap items */
.flex-wrap-responsive {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.flex-wrap-responsive > * {
  flex: 1 1 100%;
  min-width: 0; /* Prevent flex items from overflowing */
  
  @media (min-width: 640px) {
    flex: 1 1 calc(50% - var(--space-4));
  }
  
  @media (min-width: 1024px) {
    flex: 1 1 calc(33.333% - var(--space-4));
  }
}
```

### 3. Beautiful Component Patterns

**Modern Card Component:**

```css
.card {
  /* Base structure */
  background: var(--color-card);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  
  /* Beautiful shadow */
  box-shadow: var(--shadow-sm);
  
  /* Smooth transitions */
  transition: all var(--transition-base);
  
  /* Hover effect */
  &:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-2px);
    border-color: var(--color-primary);
  }
  
  /* Focus state for accessibility */
  &:focus-within {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

/* Card with gradient border (modern effect) */
.card-gradient {
  position: relative;
  background: var(--color-card);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--radius-xl);
    padding: 2px;
    background: linear-gradient(135deg, var(--color-primary), var(--color-info));
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }
}

/* Glassmorphism card */
.card-glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-2xl);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}
```

**Modern Button System:**

```css
.btn {
  /* Base styles */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  
  /* Typography */
  font-family: var(--font-family-base);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-wide);
  text-decoration: none;
  white-space: nowrap;
  
  /* Spacing */
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-lg);
  
  /* Interaction */
  border: var(--border-width-thin) solid transparent;
  cursor: pointer;
  user-select: none;
  transition: all var(--transition-base);
  
  /* States */
  &:hover {
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
  
  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

/* Button Variants */
.btn-primary {
  background: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-primary);
  
  &:hover {
    background: var(--color-primary-dark);
    box-shadow: var(--shadow-primary-lg);
  }
}

.btn-secondary {
  background: var(--color-neutral-100);
  color: var(--color-neutral-900);
  
  &:hover {
    background: var(--color-neutral-200);
  }
}

.btn-outline {
  background: transparent;
  border-color: var(--color-border);
  color: var(--color-foreground);
  
  &:hover {
    background: var(--color-muted);
    border-color: var(--color-primary);
  }
}

.btn-ghost {
  background: transparent;
  color: var(--color-foreground);
  
  &:hover {
    background: var(--color-muted);
  }
}

/* Button Sizes */
.btn-sm {
  padding: var(--space-2) var(--space-4);
  font-size: var(--font-size-xs);
}

.btn-lg {
  padding: var(--space-4) var(--space-8);
  font-size: var(--font-size-base);
}

.btn-icon {
  padding: var(--space-3);
  aspect-ratio: 1;
}

/* Button with gradient */
.btn-gradient {
  background: linear-gradient(135deg, var(--color-primary), var(--color-info));
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--color-primary-dark), var(--color-info));
    opacity: 0;
    transition: opacity var(--transition-base);
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  > * {
    position: relative;
    z-index: 1;
  }
}
```

**Beautiful Form Inputs:**

```css
.input {
  /* Base structure */
  width: 100%;
  padding: var(--space-3) var(--space-4);
  
  /* Typography */
  font-family: var(--font-family-base);
  font-size: var(--font-size-base);
  line-height: var(--line-height-normal);
  color: var(--color-foreground);
  
  /* Appearance */
  background: var(--color-background);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-lg);
  
  /* Transitions */
  transition: all var(--transition-base);
  
  /* Placeholder */
  &::placeholder {
    color: var(--color-muted-foreground);
  }
  
  /* Focus state */
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px hsl(var(--color-primary-h) var(--color-primary-s) var(--color-primary-l) / 0.1);
  }
  
  /* Error state */
  &[aria-invalid="true"] {
    border-color: var(--color-error);
    
    &:focus {
      box-shadow: 0 0 0 3px hsl(0 84% 60% / 0.1);
    }
  }
  
  /* Disabled state */
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    background: var(--color-muted);
  }
}

/* Input with icon */
.input-group {
  position: relative;
  
  .input-icon {
    position: absolute;
    left: var(--space-4);
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-muted-foreground);
    pointer-events: none;
  }
  
  .input {
    padding-left: var(--space-12);
  }
}

/* Floating label input (modern) */
.input-floating {
  position: relative;
  
  input {
    padding: var(--space-6) var(--space-4) var(--space-2);
    
    &::placeholder {
      opacity: 0;
    }
    
    &:focus::placeholder {
      opacity: 1;
    }
  }
  
  label {
    position: absolute;
    left: var(--space-4);
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-muted-foreground);
    transition: all var(--transition-base);
    pointer-events: none;
  }
  
  input:focus ~ label,
  input:not(:placeholder-shown) ~ label {
    top: var(--space-3);
    font-size: var(--font-size-xs);
    color: var(--color-primary);
  }
}
```

### 4. Smooth Animations & Micro-interactions

**Entrance Animations:**

```css
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Usage classes */
.animate-fade-in {
  animation: fadeIn var(--transition-slow) var(--ease-out);
}

.animate-slide-in-up {
  animation: slideInUp var(--transition-slow) var(--ease-out);
}

.animate-slide-in-down {
  animation: slideInDown var(--transition-slow) var(--ease-out);
}

.animate-scale-in {
  animation: scaleIn var(--transition-slow) var(--ease-spring);
}

/* Stagger children animations */
.stagger-children > * {
  animation: slideInUp var(--transition-slow) var(--ease-out);
  animation-fill-mode: backwards;
}

.stagger-children > *:nth-child(1) { animation-delay: 0ms; }
.stagger-children > *:nth-child(2) { animation-delay: 100ms; }
.stagger-children > *:nth-child(3) { animation-delay: 200ms; }
.stagger-children > *:nth-child(4) { animation-delay: 300ms; }
.stagger-children > *:nth-child(5) { animation-delay: 400ms; }
```

**Hover Effects:**

```css
/* Lift effect */
.hover-lift {
  transition: transform var(--transition-base), box-shadow var(--transition-base);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-xl);
  }
}

/* Glow effect */
.hover-glow {
  position: relative;
  transition: all var(--transition-base);
  
  &::after {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: inherit;
    background: linear-gradient(135deg, var(--color-primary), var(--color-info));
    opacity: 0;
    z-index: -1;
    filter: blur(10px);
    transition: opacity var(--transition-base);
  }
  
  &:hover::after {
    opacity: 0.7;
  }
}

/* Shine effect */
.hover-shine {
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left var(--transition-slower);
  }
  
  &:hover::before {
    left: 100%;
  }
}

/* Scale effect */
.hover-scale {
  transition: transform var(--transition-base);
  
  &:hover {
    transform: scale(1.05);
  }
}

/* Rotate effect */
.hover-rotate {
  transition: transform var(--transition-base);
  
  &:hover {
    transform: rotate(3deg);
  }
}
```

**Loading Animations:**

```css
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: translateY(-25%);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
}

@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.spinner {
  animation: spin 1s linear infinite;
}

.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.bounce {
  animation: bounce 1s infinite;
}

/* Skeleton loader */
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-neutral-200) 0%,
    var(--color-neutral-100) 50%,
    var(--color-neutral-200) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  border-radius: var(--radius-md);
}
```

### 5. Responsive Typography

```css
/* Fluid typography - scales with viewport */
.text-display {
  font-size: clamp(2rem, 5vw, 4.5rem);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
}

.text-heading {
  font-size: clamp(1.5rem, 3vw, 3rem);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.text-subheading {
  font-size: clamp(1.25rem, 2vw, 2rem);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-normal);
}

.text-body {
  font-size: clamp(1rem, 1.5vw, 1.125rem);
  line-height: var(--line-height-relaxed);
}

/* Beautiful text gradients */
.text-gradient {
  background: linear-gradient(135deg, var(--color-primary), var(--color-info));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Text with shadow */
.text-shadow {
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Responsive text alignment */
.text-responsive {
  text-align: center;
  
  @media (min-width: 768px) {
    text-align: left;
  }
}
```

### 6. Modern Section Patterns

```css
/* Hero section */
.section-hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-12) var(--space-4);
  background: linear-gradient(135deg, var(--color-background), var(--color-muted));
  position: relative;
  overflow: hidden;
  
  /* Decorative elements */
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle,
      hsl(var(--color-primary-h) var(--color-primary-s) var(--color-primary-l) / 0.1),
      transparent
    );
    animation: float 20s ease-in-out infinite;
  }
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(50px, 50px);
  }
}

/* Content section */
.section {
  padding: var(--space-16) var(--space-4);
  
  @media (min-width: 768px) {
    padding: var(--space-24) var(--space-6);
  }
  
  @media (min-width: 1024px) {
    padding: var(--space-32) var(--space-8);
  }
}

/* Alternating sections */
.section:nth-child(even) {
  background: var(--color-muted);
}

/* Section with gradient background */
.section-gradient {
  background: linear-gradient(
    135deg,
    var(--color-background),
    hsl(var(--color-primary-h) var(--color-primary-s) 95%)
  );
}
```

### 7. Responsive Navigation Patterns

```css
/* Modern navbar */
.navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--color-background);
  border-bottom: var(--border-width-thin) solid var(--color-border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  
  /* Mobile-first layout */
  .navbar-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-4);
    
    @media (min-width: 768px) {
      padding: var(--space-4) var(--space-6);
    }
  }
  
  .navbar-menu {
    display: none;
    
    @media (min-width: 768px) {
      display: flex;
      gap: var(--space-6);
      align-items: center;
    }
  }
  
  /* Mobile menu toggle */
  .navbar-toggle {
    display: block;
    
    @media (min-width: 768px) {
      display: none;
    }
  }
  
  /* Mobile menu dropdown */
  .navbar-mobile-menu {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--color-background);
    border-bottom: var(--border-width-thin) solid var(--color-border);
    padding: var(--space-4);
    box-shadow: var(--shadow-lg);
    
    &.is-open {
      display: block;
      animation: slideInDown var(--transition-base);
    }
    
    @media (min-width: 768px) {
      display: none !important;
    }
  }
}

/* Navbar link styles */
.nav-link {
  position: relative;
  padding: var(--space-2) var(--space-3);
  color: var(--color-foreground);
  text-decoration: none;
  font-weight: var(--font-weight-medium);
  transition: color var(--transition-base);
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--color-primary);
    transition: width var(--transition-base);
  }
  
  &:hover,
  &.is-active {
    color: var(--color-primary);
    
    &::after {
      width: 100%;
    }
  }
}
```

### 8. Accessibility Best Practices

```css
/* Focus visible styles */
*:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Remove focus outline for mouse users */
*:focus:not(:focus-visible) {
  outline: none;
}

/* Skip to content link */
.skip-to-content {
  position: absolute;
  top: var(--space-4);
  left: var(--space-4);
  padding: var(--space-3) var(--space-4);
  background: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-md);
  z-index: var(--z-notification);
  transform: translateY(-100%);
  transition: transform var(--transition-base);
  
  &:focus {
    transform: translateY(0);
  }
}

/* Screen reader only content */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  :root {
    --color-border: currentColor;
  }
  
  .btn {
    border-width: var(--border-width-medium);
  }
}
```

### 9. Utility Classes System

```css
/* Spacing utilities */
.m-0 { margin: 0; }
.m-1 { margin: var(--space-1); }
.m-2 { margin: var(--space-2); }
.m-4 { margin: var(--space-4); }
.m-6 { margin: var(--space-6); }
.m-8 { margin: var(--space-8); }

.mt-0 { margin-top: 0; }
.mt-4 { margin-top: var(--space-4); }
.mb-4 { margin-bottom: var(--space-4); }
.ml-4 { margin-left: var(--space-4); }
.mr-4 { margin-right: var(--space-4); }

.p-0 { padding: 0; }
.p-4 { padding: var(--space-4); }
.p-6 { padding: var(--space-6); }
.p-8 { padding: var(--space-8); }

/* Display utilities */
.hidden { display: none; }
.block { display: block; }
.inline-block { display: inline-block; }
.flex { display: flex; }
.inline-flex { display: inline-flex; }
.grid { display: grid; }

/* Flexbox utilities */
.flex-row { flex-direction: row; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.items-end { align-items: flex-end; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.justify-around { justify-content: space-around; }
.gap-2 { gap: var(--space-2); }
.gap-4 { gap: var(--space-4); }
.gap-6 { gap: var(--space-6); }

/* Text utilities */
.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }
.text-xs { font-size: var(--font-size-xs); }
.text-sm { font-size: var(--font-size-sm); }
.text-base { font-size: var(--font-size-base); }
.text-lg { font-size: var(--font-size-lg); }
.text-xl { font-size: var(--font-size-xl); }
.font-light { font-weight: var(--font-weight-light); }
.font-normal { font-weight: var(--font-weight-normal); }
.font-medium { font-weight: var(--font-weight-medium); }
.font-semibold { font-weight: var(--font-weight-semibold); }
.font-bold { font-weight: var(--font-weight-bold); }

/* Color utilities */
.text-primary { color: var(--color-primary); }
.text-muted { color: var(--color-muted-foreground); }
.bg-primary { background-color: var(--color-primary); }
.bg-muted { background-color: var(--color-muted); }

/* Border utilities */
.border { border: var(--border-width-thin) solid var(--color-border); }
.border-t { border-top: var(--border-width-thin) solid var(--color-border); }
.border-b { border-bottom: var(--border-width-thin) solid var(--color-border); }
.rounded { border-radius: var(--radius-md); }
.rounded-lg { border-radius: var(--radius-lg); }
.rounded-xl { border-radius: var(--radius-xl); }
.rounded-full { border-radius: var(--radius-full); }

/* Shadow utilities */
.shadow-sm { box-shadow: var(--shadow-sm); }
.shadow { box-shadow: var(--shadow-md); }
.shadow-lg { box-shadow: var(--shadow-lg); }
.shadow-xl { box-shadow: var(--shadow-xl); }

/* Width utilities */
.w-full { width: 100%; }
.w-auto { width: auto; }
.max-w-sm { max-width: var(--container-sm); }
.max-w-md { max-width: var(--container-md); }
.max-w-lg { max-width: var(--container-lg); }
.max-w-xl { max-width: var(--container-xl); }

/* Responsive utilities */
@media (min-width: 768px) {
  .md\:block { display: block; }
  .md\:hidden { display: none; }
  .md\:flex { display: flex; }
  .md\:grid { display: grid; }
  .md\:text-left { text-align: left; }
  .md\:text-center { text-align: center; }
}

@media (min-width: 1024px) {
  .lg\:block { display: block; }
  .lg\:hidden { display: none; }
  .lg\:flex { display: flex; }
  .lg\:grid { display: grid; }
}
```

## Component Examples with React/Next.js

### Modern Hero Section

```tsx
// components/Hero.tsx
export function Hero() {
  return (
    
      
        
          
            Build Beautiful Web Experiences
          
          
            Create stunning, responsive designs with modern CSS and thoughtful
            component architecture. Ship faster with pre-built patterns.
          
          
            
              Get Started
            
            
              View Examples
            
          
        
      
    
  );
}
```

### Feature Cards Grid

```tsx
// components/FeatureCards.tsx
const features = [
  {
    icon: '🎨',
    title: 'Beautiful Design',
    description: 'Modern, clean aesthetics that users love',
  },
  {
    icon: '📱',
    title: 'Fully Responsive',
    description: 'Perfect on every device and screen size',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Optimized performance out of the box',
  },
  {
    icon: '♿',
    title: 'Accessible',
    description: 'Built with WCAG 2.1 standards in mind',
  },
];

export function FeatureCards() {
  return (
    
      
        
          {features.map((feature, index) => (
            
              {feature.icon}
              {feature.title}
              {feature.description}
            
          ))}
        
      
    
  );
}
```

## Responsive Design Checklist

- [ ] **Mobile-first approach:** Start styling for mobile, then add breakpoints for larger screens
- [ ] **Fluid typography:** Use `clamp()` for responsive font sizes
- [ ] **Flexible layouts:** Use CSS Grid and Flexbox with `fr` units and percentages
- [ ] **Touch-friendly:** Minimum 44x44px touch targets on mobile
- [ ] **Readable line lengths:** Max 75 characters per line for body text
- [ ] **Adequate spacing:** Use consistent spacing scale across breakpoints
- [ ] **Optimized images:** Use `srcset` and modern formats (WebP, AVIF)
- [ ] **Test on real devices:** Emulators don't catch everything
- [ ] **Landscape orientation:** Don't forget about landscape mobile views
- [ ] **Print styles:** Add `@media print` styles for better printing

## Performance Best Practices

- Use CSS custom properties for dynamic theming
- Minimize repaints with `will-change` (sparingly)
- Use `transform` and `opacity` for animations (GPU-accelerated)
- Implement lazy loading for images and heavy components
- Use CSS containment (`contain` property) for performance
- Minimize CSS bundle size with purging unused styles
- Use `font-display: swap` for web fonts
- Implement critical CSS inlining for above-the-fold content

## Summary

Beautiful and responsive design requires:
1. **Solid foundation:** Design tokens and CSS variables
2. **Mobile-first mindset:** Build for small screens, enhance for large
3. **Consistent spacing:** Use a spacing scale religiously
4. **Smooth animations:** Enhance UX with tasteful motion
5. **Accessibility:** Everyone should be able to use your site
6. **Performance:** Pretty is useless if it's slow
7. **Testing:** Check on real devices across breakpoints

Always prioritize user experience over visual complexity. The best designs are beautiful AND functional.