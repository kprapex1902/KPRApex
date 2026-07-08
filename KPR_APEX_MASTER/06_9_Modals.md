# Chapter 6.9 — Modals, Drawers & Overlay System
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Modals, Drawers & Overlay System |
| Version | 1.0 |
| Status | Approved |
| Category | UI/UX Design System |

---

# 1. Purpose

The Overlay System provides focused interactions without forcing users to leave the current page.

It should feel:

• Elegant

• Lightweight

• Fast

• Premium

• Non-intrusive

Every overlay must help the user complete a task efficiently.

---

# 2. Overlay Philosophy

An overlay should never interrupt unnecessarily.

It should:

Guide the user.

Keep context.

Reduce friction.

Provide immediate feedback.

Support keyboard navigation.

---

# 3. Overlay Types

Supported Components

• Modal

• Drawer

• Dialog

• Confirmation Modal

• File Upload Modal

• Image Viewer

• Video Preview

• Search Overlay

• Command Palette

• Notification Center

• Toast

• Loading Screen

• Success Dialog

• Error Dialog

• AI Assistant Panel

---

# 4. Modal Sizes

Small

480px

Medium

720px

Large

960px

Fullscreen

100%

Responsive on mobile.

---

# 5. Modal Structure

```
Header

↓

Title

↓

Description

↓

Content

↓

Primary Action

Secondary Action

↓

Close Button
```

---

# 6. Modal Appearance

Background

Glass

Blur

24px

Radius

24px

Shadow

Soft Ambient

Border

1px White

Animation

Fade + Scale

---

# 7. Modal Behaviour

Open

Fade + Scale

Close

Fade + Scale Down

Duration

300ms

Escape Key

Enabled

Backdrop Click

Configurable

---

# 8. Drawer System

Supported Drawers

Left

Right

Bottom

Fullscreen (Mobile)

Animation

Slide

Backdrop

Glass Overlay

Swipe Support

Mobile Only

---

# 9. Confirmation Dialog

Purpose

Delete Project

Cancel Request

Remove Item

Archive

Sign Out

Structure

Warning Icon

Title

Explanation

Primary CTA

Secondary CTA

---

# 10. Success Dialog

Animation

Checkmark

Confetti (Optional)

Success Icon

Message

Reference Number

CTA

Close

---

# 11. Error Dialog

Icon

Error

Title

Problem

Solution

Retry Button

Support Link

---

# 12. Loading Overlay

Use for

Project Submission

File Upload

Deployment

Animation

Spinner

Progress Ring

Progress Bar

Skeleton

---

# 13. Toast Notifications

Position

Top Right

Stack

Maximum 5

Auto Dismiss

5 Seconds

Types

Success

Error

Info

Warning

Loading

---

# 14. Search Overlay

Keyboard Shortcut

Ctrl + K

Search

Projects

Services

Blogs

Case Studies

Fast Search

Future AI Search

---

# 15. Command Palette

Future Feature

Commands

Open Dashboard

Search

Create Project

Toggle Theme

Navigate

---

# 16. File Upload Modal

Supported

PDF

DOCX

PNG

JPG

ZIP

Maximum

20MB

Drag & Drop

Preferred

Progress Bar

Required

---

# 17. Image Viewer

Fullscreen

Zoom

Pan

Keyboard Navigation

Swipe Support

Lazy Load

---

# 18. Video Preview

Embedded Player

Fullscreen

Captions

Controls

Responsive

---

# 19. AI Assistant Drawer

Position

Right

Width

420px

Features

FAQ

Project Guidance

Service Recommendation

Requirement Summary

Future Chat

---

# 20. Accessibility

Focus Trap

Enabled

Escape Close

Enabled

ARIA Roles

dialog

Screen Reader Labels

Required

Keyboard Navigation

Supported

---

# 21. Mobile Behaviour

Fullscreen Dialog

Large Buttons

Bottom Drawer

Swipe Close

Large Touch Targets

---

# 22. Motion Design

Fade

Scale

Slide

Opacity

Blur

Duration

250–350ms

Avoid excessive animations.

---

# 23. Theme Support

Dark

Light

Future Themes

All overlays inherit semantic design tokens.

---

# 24. React Component Examples

```tsx
<Modal
  open={isOpen}
  size="lg"
  title="Start Your Project"
  onClose={handleClose}
>
  <ProjectInquiryForm />
</Modal>
```

```tsx
<Drawer
  side="right"
  open={isOpen}
>
  <AIAssistant />
</Drawer>
```

---

# 25. Folder Structure

```
components/

overlay/

Modal.tsx

Drawer.tsx

Dialog.tsx

Toast.tsx

LoadingOverlay.tsx

SearchModal.tsx

CommandPalette.tsx

ImageViewer.tsx

VideoModal.tsx
```

---

# 26. Performance

Portal Rendering

GPU Animations

Lazy Mount

Unmount on Close

Minimal Repaint

Optimized Blur

---

# 27. Security

Sanitize Content

Prevent Clickjacking

Secure File Upload

Validate Inputs

Restrict File Types

---

# 28. Testing Checklist

✓ Open / Close

✓ Escape Key

✓ Focus Trap

✓ Screen Readers

✓ Mobile Drawer

✓ Upload Files

✓ Toast Queue

✓ Theme Switching

✓ Keyboard Navigation

✓ Performance

---

# 29. Future Enhancements

Voice Commands

AI Project Wizard

Interactive Onboarding

Collaborative Review Modal

Project Timeline Drawer

Client Chat Panel

Meeting Scheduler

Invoice Preview

---

# 30. Design Principles

Overlays should never feel like interruptions.

They should feel like natural extensions of the interface.

Animations should reinforce context.

Every dialog should help users make confident decisions.

---

# Chapter Summary

This chapter defines the complete Overlay System for KPR Apex.

It establishes:

✔ Modal System

✔ Drawer System

✔ Dialogs

✔ Toast Notifications

✔ Search Overlay

✔ AI Assistant Panel

✔ Upload Workflow

✔ Accessibility

✔ Motion Design

✔ React Component Standards

The Overlay System ensures focused interactions while maintaining the premium visual identity and usability standards of KPR Apex.
