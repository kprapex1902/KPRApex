# Chapter 6.3 — Typography System
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Typography System |
| Version | 1.0 |
| Status | Approved |
| Category | UI/UX Design System |

---

# 1. Purpose

Typography is the voice of KPR Apex.

Every heading, paragraph, button, and label should communicate professionalism, clarity, and confidence.

The typography system should create a strong visual hierarchy while maintaining excellent readability across all devices.

---

# 2. Typography Philosophy

Typography should feel:

• Modern

• Elegant

• Professional

• Minimal

• Easy to Read

• Premium

Never use typography as decoration.

Typography should communicate information clearly.

---

# 3. Font Families

## Primary Font

Inter

Purpose:

- UI
- Navigation
- Body
- Forms
- Dashboard

---

## Secondary Font

Space Grotesk

Purpose:

- Hero Headings
- Titles
- Feature Sections
- Premium Branding

---

## Monospace Font

JetBrains Mono

Purpose:

- Code
- API Examples
- Technical Information
- Terminal UI

---

# 4. Font Loading Strategy

- Use Variable Fonts where possible.
- Preload primary fonts.
- Enable `font-display: swap`.
- Minimize font weights.
- Avoid loading unnecessary families.

---

# 5. Typography Scale

## Display

Display XL → 72px

Display L → 64px

Display M → 56px

Display S → 48px

---

## Heading

H1 → 40px

H2 → 36px

H3 → 32px

H4 → 28px

H5 → 24px

H6 → 20px

---

## Body

Large → 20px

Medium → 18px

Default → 16px

Small → 14px

Caption → 12px

Micro → 10px

---

# 6. Responsive Typography

Desktop

Display XL → 72px

Tablet

Display XL → 56px

Mobile

Display XL → 40px

Typography should scale smoothly using CSS `clamp()`.

Example:

font-size: clamp(2rem, 5vw, 4.5rem);

---

# 7. Font Weights

Light → 300

Regular → 400

Medium → 500

SemiBold → 600

Bold → 700

ExtraBold → 800

Avoid using more than three weights on the same page.

---

# 8. Line Height

Display → 110%

Headings → 120%

Body → 160%

Caption → 150%

Good line spacing improves readability.

---

# 9. Letter Spacing

Display → -2%

Heading → -1%

Body → Normal

Button → +2%

Never over-tighten body text.

---

# 10. Text Colors

Heading

Text Primary

Body

Text Secondary

Caption

Muted

Links

Primary Accent

Disabled

Gray

---

# 11. Paragraph Width

Maximum:

70 characters

or

720px

Long paragraphs reduce readability.

---

# 12. Heading Rules

Every page must contain:

One H1 only

Logical heading hierarchy:

H1

↓

H2

↓

H3

↓

H4

Never skip heading levels unnecessarily.

---

# 13. Hero Typography

Headline

Display XL

Bold

Gradient Highlight (optional)

Subheading

Body Large

Readable

Maximum Width:

700px

---

# 14. Navigation Typography

Font Size

16px

Weight

500

Hover

Accent Color

Active

Underline Indicator

---

# 15. Button Typography

Font

Inter

Weight

600

Letter Spacing

+2%

Transform

None

Avoid ALL CAPS.

---

# 16. Form Typography

Label

14px

Medium

Placeholder

14px

Muted

Helper Text

12px

Caption

Error Text

12px

Danger Color

---

# 17. Card Typography

Title

H4

Description

Body

Metadata

Caption

CTA

Button Typography

---

# 18. Dashboard Typography

Section Heading

H3

Card Title

H5

Table Header

Medium

Data

Body

Statistics

Display S

---

# 19. Pricing Typography

Price

Display M

Currency

Body Large

Features

Body

CTA

Button Typography

---

# 20. Code Typography

JetBrains Mono

16px

Line Height

170%

Background

Dark Surface

Rounded Corners

---

# 21. Blockquotes

Italic

Accent Border

Muted Background

Readable Width

---

# 22. Lists

Use consistent spacing.

Bullet Indentation:

24px

Gap:

8px

Maximum nesting:

3 levels

---

# 23. Links

Underline on Hover

Accent Color

Accessible Contrast

Focus Ring Visible

---

# 24. Writing Style

Tone:

Professional

Friendly

Helpful

Simple

Avoid:

Corporate Buzzwords

Overly Technical Language

Exaggerated Marketing Claims

---

# 25. Content Principles

Use:

Short paragraphs

Clear headings

Bullet lists

Visual hierarchy

Examples

Avoid:

Walls of text

Complex vocabulary

Long sentences

---

# 26. Accessibility

Minimum font size:

16px

Line spacing:

1.5+

Contrast:

WCAG AA

No text inside images.

---

# 27. Dark Theme Typography

White

Primary

Gray

Secondary

Muted

Caption

Accent

Links

Maintain contrast ratio.

---

# 28. Light Theme Typography

Dark Gray

Primary

Medium Gray

Secondary

Muted

Caption

Blue

Links

---

# 29. SEO Typography

Proper heading hierarchy.

Meaningful titles.

Readable paragraphs.

Semantic HTML.

Structured content.

---

# 30. Typography Checklist

✓ One H1 per page

✓ Readable paragraphs

✓ Responsive scaling

✓ Proper spacing

✓ Semantic headings

✓ Accessible contrast

✓ Consistent font weights

✓ Mobile optimized

✓ No decorative fonts

---

# 31. Future Expansion

Support:

RTL Languages

Multi-language websites

Dynamic font scaling

Accessibility font mode

Brand customization

---

# Chapter Summary

This chapter establishes the complete typography system for KPR Apex.

It defines:

✔ Font Families

✔ Typography Scale

✔ Responsive Typography

✔ Heading Hierarchy

✔ Body Text

✔ Button Text

✔ Dashboard Typography

✔ Accessibility

✔ SEO Typography

✔ Writing Principles

Every screen within the KPR Apex ecosystem should follow this typography system to ensure consistency, readability, accessibility, and a premium user experience.
