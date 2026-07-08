# Chapter 6.7 — Cards & Content Components
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Cards & Content Components |
| Version | 1.0 |
| Status | Approved |
| Category | UI/UX Design System |

---

# 1. Purpose

Cards are the primary content containers used throughout KPR Apex.

Every card should communicate information quickly while maintaining a premium visual experience.

Cards should feel:

• Modern

• Interactive

• Premium

• Minimal

• Responsive

• Accessible

---

# 2. Design Philosophy

Cards should never feel like simple boxes.

Each card should:

Guide attention.

Encourage interaction.

Tell a small story.

Create depth.

Maintain visual hierarchy.

---

# 3. Card Principles

Every card must have:

Clear hierarchy

Consistent padding

Rounded corners

Soft elevation

Smooth hover state

Readable typography

Responsive layout

---

# 4. Card Structure

```
┌────────────────────────────┐
│ Image / Icon / Preview     │
├────────────────────────────┤
│ Category Tag               │
│ Title                      │
│ Description                │
│ Tech Stack                 │
│ Metadata                   │
├────────────────────────────┤
│ CTA Buttons                │
└────────────────────────────┘
```

---

# 5. Standard Card Sizes

Small

280px

Medium

360px

Large

420px

Auto Responsive

Preferred

---

# 6. Border Radius

Default

24px

Glass Variant

28px

Minimal

16px

---

# 7. Padding

Internal Padding

24px

Large Cards

32px

Mobile

20px

---

# 8. Service Card

Purpose

Display agency services.

Contains

Icon

Service Name

Description

Key Benefits

CTA

Hover Animation

Example

• Website Development

• UI/UX Design

• AI Integration

---

# 9. Portfolio Card

Purpose

Show completed work.

Contains

Project Image

Project Name

Category

Technology

Short Description

Timeline

Buttons

Live Demo

GitHub

Case Study

---

# 10. Case Study Card

Purpose

Highlight project outcomes.

Contains

Problem

Solution

Process

Results

Metrics

CTA

---

# 11. Testimonial Card

Contains

Client Photo

Name

Company

Review

Rating

Project Type

Date

Hover

Glass Highlight

---

# 12. Pricing Card

Contains

Package Name

Price

Features

Timeline

CTA

Popular Badge

Comparison

---

# 13. Blog Card

Contains

Cover Image

Category

Reading Time

Title

Description

Author

Publish Date

Read More

---

# 14. Team Card

Contains

Photo

Name

Role

Skills

Social Links

Bio

---

# 15. Technology Card

Contains

Technology Logo

Name

Experience

Projects

Category

---

# 16. Statistics Card

Purpose

Display metrics.

Examples

Projects

Clients

Experience

Technologies

Satisfaction

Animated Counter

---

# 17. Dashboard Card

Contains

Icon

Metric

Percentage

Trend

Mini Chart

Status

---

# 18. Feature Card

Contains

Illustration

Title

Description

Benefits

CTA

---

# 19. FAQ Card

Contains

Question

Expandable Answer

Animation

Chevron Rotation

---

# 20. Contact Card

Contains

Phone

Email

Location

Working Hours

Map Link

---

# 21. Card States

Default

Hover

Focused

Pressed

Selected

Loading

Disabled

Error

---

# 22. Hover Animation

Allowed

Lift

Glow

Border Highlight

Scale 1.02

Image Zoom

Gradient Shift

Not Allowed

Aggressive Rotation

Large Bounce

Flash

---

# 23. Glassmorphism Cards

Background

rgba(255,255,255,0.08)

Blur

20px

Border

1px

Shadow

Soft Ambient

Hover

Increase Opacity

---

# 24. Image Rules

16:9 Ratio

Lazy Loaded

Rounded Corners

Optimized

WebP Preferred

Placeholder While Loading

---

# 25. Badge System

Examples

Featured

New

Popular

AI

Premium

Open Source

Case Study

Hackathon

Academic

Client Project

---

# 26. Tags

Technologies

React

Next.js

Node.js

Express

MongoDB

PostgreSQL

TypeScript

Tailwind

Framer Motion

Three.js

GSAP

---

# 27. Portfolio Card Actions

Primary

View Project

Secondary

Case Study

GitHub

Live Demo

Share

---

# 28. Motion Design

Fade

Slide Up

Scale

Glow

Image Reveal

Border Animation

Duration

250–400ms

---

# 29. Responsive Rules

Desktop

Three Columns

Tablet

Two Columns

Mobile

Single Column

Equal Heights

Automatic

---

# 30. Accessibility

Keyboard Navigation

Screen Reader Labels

Focus Ring

Readable Contrast

Large Click Area

Alt Text Required

---

# 31. Performance

Lazy Load Images

GPU Accelerated Animations

Avoid Heavy Shadows

Use CSS Transforms

Optimize SVG Icons

---

# 32. React Component API

```tsx
<ProjectCard
    title="InterviewIQ"
    category="Web Development"
    technologies={[
        "React",
        "Node.js",
        "Express",
        "MongoDB"
    ]}
    image="/projects/interviewiq.webp"
    github="..."
    liveDemo="..."
    featured
/>
```

---

# 33. Future Components

AI Showcase Card

Client Success Card

Interactive Timeline Card

Certificate Card

Award Card

Achievement Card

Video Showcase Card

3D Showcase Card

Interactive Dashboard Widget

---

# 34. Design Checklist

✓ Consistent Padding

✓ Responsive

✓ Accessible

✓ Smooth Hover

✓ Proper Hierarchy

✓ Optimized Images

✓ Reusable Component

✓ Token Driven

✓ Semantic HTML

✓ Dark & Light Support

---

# Chapter Summary

This chapter establishes the complete Card & Content Component system for KPR Apex.

It defines:

✔ Service Cards

✔ Portfolio Cards

✔ Case Studies

✔ Testimonials

✔ Pricing Cards

✔ Dashboard Widgets

✔ Technology Cards

✔ Statistics Cards

✔ Motion Rules

✔ Accessibility

✔ React Component Standards

Cards are the primary storytelling elements of KPR Apex. Every card should combine beautiful design, meaningful information, and purposeful interaction while remaining reusable, responsive, and scalable across the entire ecosystem.
