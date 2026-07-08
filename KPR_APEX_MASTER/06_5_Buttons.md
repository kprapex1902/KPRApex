# Chapter 6.5 — Buttons & Interactive Components
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Buttons & Interactive Components |
| Version | 1.0 |
| Status | Approved |
| Category | UI/UX Design System |

---

# 1. Purpose

Buttons are the primary interaction point between users and the KPR Apex ecosystem.

Every button must communicate:

• Action

• Feedback

• Accessibility

• Confidence

The user should always understand:

"What happens if I click this?"

---

# 2. Design Philosophy

Buttons should feel:

Premium

Modern

Interactive

Accessible

Fast

Responsive

Every interaction must provide visual feedback.

---

# 3. Button Hierarchy

Level 1

Primary CTA

Example:

Request a Project

Book Consultation

---

Level 2

Secondary Button

Example:

View Portfolio

Explore Services

---

Level 3

Ghost Button

Example:

Learn More

Read Case Study

---

Level 4

Text Button

Example:

View All

Read More

Back

---

# 4. Button Types

## Primary

Filled

Blue Background

White Text

Shadow

Rounded

Hover Glow

---

## Secondary

Outline

Glass Background

Blue Border

Hover Fill

---

## Ghost

Transparent

Borderless

Text Only

Hover Background

---

## Icon Button

Icon Only

Rounded

Hover Scale

Tooltip Support

---

## Floating Action Button (FAB)

Circular

Bottom Right

Quick Contact

Scroll to Top

Chat

---

## Split Button

Primary Action

Dropdown

Used for:

Download

Export

More Options

---

## Toggle Button

ON

OFF

Animated

Accessible

---

## Loading Button

Spinner

Disabled

Text Changes

Example:

Submitting...

---

## Success Button

Green

Check Icon

Animation

---

## Danger Button

Red

Confirmation Required

---

# 5. Button Sizes

Extra Small

32px Height

Small

40px

Medium

48px

Large

56px

Extra Large

64px

---

# 6. Border Radius

Default

16px

Rounded

24px

Pill

999px

Circle

50%

---

# 7. Padding

Horizontal

24px

Vertical

14px

Large Buttons

32px Horizontal

---

# 8. Typography

Font

Inter

Weight

600

Size

16px

Letter Spacing

+2%

Text Transform

None

---

# 9. Icons

Icons should be:

Lucide Icons

SVG

20px

Left or Right aligned

Optional animation

---

# 10. Hover States

Hover Effects

Glow

Elevation

Border Brightness

Scale 1.02

Gradient Shift

Cursor Pointer

Never over animate.

---

# 11. Active State

Scale

0.98

Shadow Reduced

Glow Reduced

Instant Feedback

---

# 12. Focus State

Visible Outline

2px Blue Ring

Keyboard Friendly

WCAG AA

---

# 13. Disabled State

Reduced Opacity

No Hover

No Shadow

Cursor Not Allowed

Readable Contrast

---

# 14. Loading State

Spinner

Progress Ring

Text Update

Disable Multiple Clicks

---

# 15. Success State

Green Glow

Check Animation

Success Toast

Optional Confetti

---

# 16. Error State

Red Border

Shake Animation

Error Message

Retry Option

---

# 17. Motion Design

Hover Duration

200ms

Press

120ms

Release

150ms

Spring Animation

Preferred

---

# 18. Magnetic Hover

Primary CTA buttons may include:

Mouse Attraction

Subtle Movement

Glow Tracking

Use only on Hero CTAs.

---

# 19. Ripple Effect

Optional

Soft Ripple

Center Expansion

No Material-style splash.

---

# 20. Button Shadows

Default

Soft Shadow

Hover

Medium Shadow

Pressed

Reduced Shadow

Glass Buttons

Ambient Glow

---

# 21. Glass Buttons

Glass Background

Blur

20px

Opacity

18%

Border

1px White

Hover

Increase Opacity

---

# 22. Gradient Buttons

Used Sparingly

Blue → Purple

Hover

Animated Gradient

Hero Section Only

---

# 23. Floating Buttons

Examples

WhatsApp

Chat

Scroll to Top

Call

Email

Must not obstruct content.

---

# 24. Mobile Buttons

Minimum Height

48px

Touch Target

44px Minimum

Full Width

Recommended

Sticky CTA

Optional

---

# 25. Accessibility

Keyboard Navigation

Screen Reader Labels

Visible Focus

High Contrast

Large Touch Targets

---

# 26. Confirmation Buttons

Used for:

Delete

Cancel Project

Remove Data

Require Confirmation Modal.

---

# 27. Button Groups

Equal Height

Consistent Spacing

Responsive Stack

Desktop

Horizontal

Mobile

Vertical

---

# 28. Theme Support

Dark

Light

Future Themes

Buttons should inherit semantic color tokens.

---

# 29. Animation Rules

Allowed

Fade

Scale

Glow

Elevation

Border

Gradient Shift

Avoid

Bounce

Flash

Rapid Rotation

Large Movement

---

# 30. Performance

GPU Accelerated

CSS Transform

Opacity Animation

Avoid Layout Thrashing

Lazy-load Icons

---

# 31. React Component Structure

```

<Button

variant="primary"

size="lg"

icon={<ArrowRight />}

loading={false}

disabled={false}

fullWidth={false}

/>

```

Reusable.

Composable.

Token Driven.

---

# 32. Developer Guidelines

Never hardcode colors.

Never duplicate styles.

Use design tokens.

Support all states.

Support keyboard navigation.

Write reusable components.

---

# 33. Testing Checklist

✓ Hover

✓ Active

✓ Disabled

✓ Loading

✓ Success

✓ Error

✓ Keyboard

✓ Mobile

✓ Tablet

✓ Dark Mode

✓ Light Mode

✓ Screen Readers

---

# 34. Future Enhancements

AI Animated Buttons

Voice Activated CTA

Gesture Support

Haptic Feedback (PWA)

Micro Sound Effects (Optional)

---

# Chapter Summary

This chapter defines the complete button system for KPR Apex.

It establishes:

✔ Button Hierarchy

✔ Variants

✔ Sizes

✔ Motion

✔ Accessibility

✔ States

✔ React Architecture

✔ Performance Rules

✔ Developer Standards

✔ Testing Checklist

Every interactive action across the KPR Apex ecosystem must follow this button specification to ensure consistency, accessibility, and a premium user experience.
