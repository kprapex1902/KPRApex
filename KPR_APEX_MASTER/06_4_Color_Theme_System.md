# Chapter 6.4 — Color & Theme System
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Color & Theme System |
| Version | 1.0 |
| Status | Approved |
| Category | UI/UX Design System |

---

# 1. Purpose

The Color & Theme System establishes the complete visual language of KPR Apex.

Colors are not used merely for decoration—they communicate hierarchy, emotion, feedback, interaction, and brand identity.

The system must support:

- Dark Theme (Default)
- Light Theme
- Future Themes
- Accessibility
- White Label Branding

---

# 2. Theme Philosophy

KPR Apex should feel:

- Premium
- Futuristic
- Elegant
- Clean
- Intelligent

The default experience should resemble a luxury software company rather than a typical agency website.

Dark mode is the primary brand experience.

---

# 3. Theme Architecture

The application must support:

```
Theme
│
├── Dark (Default)
├── Light
├── Midnight
├── Aurora
├── Cyber
├── Glass
└── Client Custom (Future)
```

Every theme must share the same semantic token structure.

---

# 4. Semantic Color System

Never reference colors directly.

Instead use semantic names.

Example:

```
Primary
Secondary
Accent
Surface
Background
Border
Success
Warning
Danger
Info
Text Primary
Text Secondary
Muted
```

---

# 5. Dark Theme Palette

## Background

Primary

#050816

Secondary

#0B1120

Surface

#111827

Card

#161B22

Overlay

rgba(0,0,0,0.65)

---

## Text

Primary

#FFFFFF

Secondary

#CBD5E1

Muted

#94A3B8

Disabled

#64748B

---

## Brand

Primary

#3B82F6

Hover

#2563EB

Active

#1D4ED8

Secondary

#8B5CF6

Accent

#06B6D4

---

## Status

Success

#10B981

Warning

#F59E0B

Danger

#EF4444

Info

#3B82F6

---

# 6. Light Theme Palette

Background

#FFFFFF

Surface

#F8FAFC

Card

#FFFFFF

Border

#E2E8F0

Primary Text

#0F172A

Secondary Text

#475569

Muted

#64748B

Brand colors remain unchanged.

---

# 7. Color Psychology

Blue

Trust

Technology

Confidence

Purple

Innovation

Creativity

Luxury

Cyan

Intelligence

Modern UI

Energy

Emerald

Growth

Success

Completion

Amber

Attention

Highlight

Notifications

Red

Errors

Warnings

Critical States

---

# 8. Gradient System

Primary Gradient

Blue → Purple

Hero Gradient

Blue → Cyan

Premium Gradient

Purple → Pink

Aurora Gradient

Blue → Purple → Cyan

Emerald Gradient

Green → Cyan

Rules

Never use more than one major gradient in a single section.

---

# 9. Glow Effects

Hero Objects

Blue Glow

CTA Buttons

Soft Blue Glow

Interactive Cards

Purple Glow

Cursor

Cyan Glow

Glass Cards

White Ambient Glow

Glow must remain subtle.

---

# 10. Glassmorphism Palette

Background

rgba(255,255,255,0.08)

Border

rgba(255,255,255,0.15)

Blur

20px

Shadow

Soft Ambient

Hover

Increase opacity slightly.

---

# 11. Surface Levels

Level 0

Background

Level 1

Cards

Level 2

Floating Cards

Level 3

Navigation

Level 4

Modal

Level 5

Tooltip

Each level should have a distinct elevation.

---

# 12. Interactive States

Normal

Hover

Pressed

Focused

Disabled

Loading

Success

Error

Every interactive component must define all states.

---

# 13. Button Colors

Primary

Blue Fill

White Text

Secondary

Glass

Outline

Ghost

Transparent

Danger

Red

Success

Green

---

# 14. Form Colors

Default Border

Border Token

Focus

Primary Blue

Error

Danger Red

Success

Emerald

Placeholder

Muted

---

# 15. Card Colors

Background

Surface

Border

Glass Border

Hover

Gradient Border

Shadow

Soft

---

# 16. Dashboard Colors

Sidebar

Dark Surface

Top Bar

Dark Surface

Widgets

Glass Cards

Charts

Accessible Palette

Avoid oversaturated colors.

---

# 17. Chart Palette

Blue

Purple

Cyan

Emerald

Amber

Rose

Maintain color consistency across analytics.

---

# 18. Theme Switching

Transition Time

300ms

Animate

Background

Text

Cards

Borders

Icons

Shadows

No flashing.

No abrupt transitions.

---

# 19. Accessibility

Minimum Contrast

WCAG AA

Interactive States

Clearly distinguishable

Do not rely on color alone.

Always combine color with icons or text.

---

# 20. Motion + Color

Hover

Glow

Gradient Shift

Opacity

Border Animation

Never animate every element simultaneously.

---

# 21. Dark Mode Rules

Primary Experience

Default Theme

High Contrast

Premium Appearance

Blue highlights

Glass effects

Soft shadows

---

# 22. Light Mode Rules

Minimal

Bright

Readable

Professional

Reduced glow

Soft shadows

Higher whitespace emphasis

---

# 23. Future Theme Support

Cyberpunk

Midnight

Aurora

Neon

Corporate

Minimal White

Festival Themes

Client Branding

Each theme should inherit the same component system.

---

# 24. Color Usage Guidelines

Blue

Primary CTA

Purple

Premium Sections

Emerald

Completed Work

Amber

Announcements

Red

Errors Only

Never overuse accent colors.

---

# 25. Theme Toggle

Top Navigation

Animated Toggle

Remember user preference

Persist in Local Storage

Smooth animation

---

# 26. Color Consistency Rules

Never invent new colors inside components.

Always consume design tokens.

No inline HEX values.

No hardcoded RGB values.

---

# 27. Performance

Use CSS Variables.

Avoid generating colors dynamically.

Preload theme tokens.

Prevent layout shift during theme switching.

---

# 28. SEO & Accessibility

Dark mode must preserve readability.

Meta theme-color should update dynamically.

Support browser color scheme preference.

---

# 29. Future Expansion

Support:

- Dynamic Client Branding
- Organization Themes
- Seasonal Themes
- Accessibility Themes
- White Label Products

---

# 30. Theme Checklist

✔ Dark Theme

✔ Light Theme

✔ Accessible Contrast

✔ Semantic Colors

✔ Smooth Switching

✔ Responsive

✔ Performance Optimized

✔ Design Token Based

✔ Glassmorphism Compatible

✔ Future Ready

---

# Chapter Summary

This chapter establishes the official Color & Theme System for KPR Apex.

It defines:

✔ Dark & Light Themes

✔ Semantic Color Tokens

✔ Brand Palette

✔ Color Psychology

✔ Gradients

✔ Glow Effects

✔ Glassmorphism

✔ Theme Switching

✔ Accessibility

✔ Future Theme Architecture

All future interfaces, dashboards, landing pages, client portals, and applications must use this color system to maintain a consistent and premium brand experience.
