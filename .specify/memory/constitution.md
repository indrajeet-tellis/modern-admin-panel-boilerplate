# Modern Salon SaaS Dashboard Theme System Constitution

## Core Principles

### I. Token-Driven Design (NON-NEGOTIABLE)

All visual properties derive from centralized design tokens as the single source of truth; No hard-coded values in production code; Token changes cascade globally; Design tokens control colors, spacing, typography, shadows, and all visual aspects

### II. Global Consistency

One theme system across all salon SaaS interfaces; CSS Custom Properties for runtime theme switching; Component tokens mapped consistently; Cross-platform compatibility (web, mobile, desktop)

### III. User Adaptability (NON-NEGOTIABLE)

Support light/dark modes with seamless switching; Multiple skins (default shadows, bordered variants); Layout options (vertical, collapsed, horizontal); Density controls (compact, wide, comfortable); Accessibility preferences (high contrast, reduced motion)

### IV. Accessibility First

WCAG AA compliance mandatory (4.5:1 contrast minimum); Keyboard navigation with visible focus rings; ARIA support for all interactive elements; Color never sole indicator of state; Reduced motion support required

### V. Professional Warmth & Scalability

Design voice: Professional yet approachable, minimal and warm; Emotional goal: Reduce stress for salon owners and staff; Scalable architecture: New themes added without breaking existing; Performance: Theme switching within 240ms, no layout shifts

## Technical Architecture Requirements

Design Token Structure: Foundation → Semantic → Component token hierarchy; CSS Custom Properties for runtime variables; Theme Provider for user preference persistence; LocalStorage for settings synchronization; Figma UI Kit with theme variants; React Component Library with Storybook documentation

## Theme Configuration Standards

Supported Options: Color Mode (light/dark), Skin (default/bordered), Layout (vertical/collapsed/horizontal), Density (compact/wide/comfortable); Additional Features: Focus mode, High contrast mode, Reduced motion; Settings UI: Theme panel with live preview, instant feedback, easy reset; User preferences must persist across sessions and sync across devices

## Governance

Design System Team: Maintains token integrity, provides component specifications, conducts accessibility reviews; Development Teams: Implement per specifications, follow token-based practices, report inconsistencies; All theme changes require design system approval; Accessibility regressions are blockers; Component variants must support all theme configurations

**Version**: 1.0.0 | **Ratified**: 2025-09-24 | **Last Amended**: 2025-09-24
