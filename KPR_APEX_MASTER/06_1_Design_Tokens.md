# Chapter 6.1 – Design Tokens

# Chapter 6.1 — Design Tokens
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Design Tokens |
| Version | 1.0 |
| Status | Approved |
| Category | Design System |

---

# 1. Purpose

Design Tokens are the single source of truth for every visual property in KPR Apex.

Every component, page, animation, and interaction must use these tokens.

Never hardcode colors, spacing, font sizes, border radius, or shadows.

Everything should come from this system.

---

# 2. Design Principles

The token system should be:

• Consistent

• Reusable

• Scalable

• Accessible

• Themeable

• Easy to maintain

---

# 3. Naming Convention

Use semantic naming instead of color naming.

Correct:

Primary

Secondary

Accent

Surface

Success

Warning

Danger

Muted

Border

Incorrect:

Blue

Purple

Green

Dark Gray

---

# 4. Color Tokens

## Background

Background Primary

#050816

Background Secondary

#0B1120

Background Surface

#111827

Background Card

#161B22

Glass Background

rgba(255,255,255,0.08)

---

## Text

Text Primary

#FFFFFF

Text Secondary

#C9D1D9

Text Muted

#8B949E

Text Disabled

#6B7280

---

## Brand

Primary

#3B82F6

Primary Hover

#2563EB

Primary Active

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

## Borders

Border Primary

rgba(255,255,255,0.12)

Border Strong

rgba(255,255,255,0.20)

Border Focus

Primary Color

---

# 5. Typography Tokens

Primary Font

Inter

Secondary Font

Space Grotesk

Code Font

JetBrains Mono

---

# 6. Font Scale

Display XL

72px

Display L

60px

Display M

48px

Heading XL

40px

Heading L

32px

Heading M

28px

Heading S

24px

Body Large

20px

Body

16px

Body Small

14px

Caption

12px

---

# 7. Font Weight

Light

300

Regular

400

Medium

500

SemiBold

600

Bold

700

ExtraBold

800

---

# 8. Spacing Tokens

Base Unit

8px

Scale

4

8

12

16

24

32

40

48

64

80

96

128

160

192

Never use custom spacing.

---

# 9. Border Radius

Small

8px

Medium

16px

Large

24px

XL

32px

Pill

999px

Circle

50%

---

# 10. Shadows

Small

Card Hover

Medium

Floating Card

Large

Modal

Extra Large

Hero Objects

Glass Shadow

Soft Blur Shadow

---

# 11. Blur

Small

8px

Medium

16px

Large

24px

Extra Large

40px

---

# 12. Opacity

Disabled

40%

Glass

15%

Overlay

60%

Modal Background

80%

---

# 13. Z Index

Navbar

100

Dropdown

200

Drawer

300

Modal

400

Toast

500

Loader

999

---

# 14. Animation Duration

Fast

150ms

Normal

300ms

Medium

500ms

Slow

800ms

Hero

1200ms

---

# 15. Animation Curve

Ease Out

Ease In Out

Spring

Bounce (only for playful micro interactions)

Avoid Linear

---

# 16. Elevation

Level 1

Cards

Level 2

Floating Cards

Level 3

Navigation

Level 4

Dialogs

Level 5

Notifications

---

# 17. Breakpoints

Mobile

0–639px

Tablet

640–1023px

Laptop

1024–1279px

Desktop

1280–1535px

Wide

1536px+

---

# 18. Grid

Desktop

12 Columns

Tablet

8 Columns

Mobile

4 Columns

Container Max Width

1440px

---

# 19. Icon Sizes

XS

16px

Small

20px

Medium

24px

Large

32px

XL

48px

---

# 20. Avatar Sizes

Small

32px

Medium

48px

Large

64px

XL

96px

---

# 21. Button Heights

Small

36px

Medium

44px

Large

52px

Extra Large

60px

---

# 22. Input Heights

Small

40px

Medium

48px

Large

56px

---

# 23. Card Width

Small

280px

Medium

360px

Large

420px

Auto Responsive

Preferred

---

# 24. Section Width

Content

720px

Standard

960px

Wide

1200px

Full

1440px

---

# 25. Cursor Tokens

Pointer

Grab

Loading

Disabled

Interactive

---

# 26. Theme Tokens

Dark

Primary Theme

Light

Secondary Theme

Future Themes

Cyber

Glass

Midnight

Aurora

---

# 27. Glassmorphism Tokens

Opacity

18%

Blur

20px

Border

1px

Radius

24px

Shadow

Soft Glow

---

# 28. Glow Tokens

Blue Glow

Purple Glow

Cyan Glow

Green Glow

Hover Glow

Hero Glow

---

# 29. Motion Tokens

Hover Lift

Hover Scale

Fade Up

Fade Down

Slide Left

Slide Right

Rotate

Parallax

Magnetic Hover

Reveal

---

# 30. Accessibility Tokens

Minimum Contrast

WCAG AA

Focus Ring

2px

Keyboard Outline

Visible

Reduced Motion

Supported

Touch Target

44px Minimum

---

# 31. Future Token Support

Dynamic Themes

Brand Customization

Holiday Themes

Accessibility Themes

Client White Label

---

# 32. Token Rules

Never hardcode values.

Never duplicate tokens.

Always use semantic names.

Every component should consume tokens.

Dark and Light themes must use the same token structure.

---

# Chapter Summary

This chapter defines the foundation of the KPR Apex Design System.

Everything built in future chapters—from buttons and cards to dashboards and animations—must reference these tokens.

These tokens ensure:

✔ Visual consistency

✔ Easier maintenance

✔ Theme switching

✔ Better accessibility

✔ Scalability

✔ Faster development

✔ Professional engineering standards

This document is the single source of truth for all UI values across the KPR Apex ecosystem.