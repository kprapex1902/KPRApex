# Chapter 6.6 — Forms & Input Components
## KPR Apex Master Documentation v1.0

---

# Document Information

| Field | Value |
|-------|-------|
| Document | Forms & Input Components |
| Version | 1.0 |
| Status | Approved |
| Category | UI/UX Design System |

---

# 1. Purpose

Forms are the primary conversion mechanism of KPR Apex.

Every form should reduce friction, encourage completion, and build confidence.

The user should never feel overwhelmed.

Every field must have a purpose.

---

# 2. Design Philosophy

Forms should feel:

- Clean
- Minimal
- Premium
- Fast
- Friendly
- Intelligent
- Secure

The form should feel like a conversation instead of paperwork.

---

# 3. Form Types

### Contact Form

Purpose:

General enquiries

---

### Project Inquiry Form

Purpose:

Collect client requirements.

---

### Consultation Booking

Purpose:

Schedule meetings.

---

### Newsletter Form

Purpose:

Collect emails.

---

### Feedback Form

Purpose:

Collect user feedback.

---

### Admin Forms

Purpose:

Manage content.

---

# 4. Form Structure

Every form follows:

Title

↓

Description

↓

Input Fields

↓

Validation

↓

Submit Button

↓

Success Screen

---

# 5. Input Types

Supported Inputs:

Text

Email

Password

Phone

Company

Website

Textarea

Dropdown

Checkbox

Radio

File Upload

Date Picker

Time Picker

Budget Slider

Tag Input

Search Input

OTP

URL

---

# 6. Input Sizes

Small

40px

Medium

48px

Large

56px

Extra Large

64px

---

# 7. Border Radius

Default

16px

Glass Variant

24px

Rounded Variant

999px

---

# 8. Label Rules

Always visible.

Never rely only on placeholders.

Labels remain above inputs.

Required fields marked with *

---

# 9. Placeholder Rules

Examples only.

Never replace labels.

Color:

Muted

---

# 10. Helper Text

Explain:

Expected format

Example values

Character limits

Optional guidance

---

# 11. Validation

Validate:

On Blur

On Submit

Real-Time (where appropriate)

---

# 12. Error Messages

Should be:

Specific

Helpful

Actionable

Example:

❌ Invalid Email

Instead of

❌ Error

---

# 13. Success Messages

Example:

"Thank you!

Your project request has been received.

Our team will contact you within 24 hours."

---

# 14. Required Project Fields

Client Name

Business Name

Email

Phone

Project Type

Budget

Timeline

Project Description

Reference Websites

Additional Notes

---

# 15. Optional Fields

Company Size

Target Audience

Brand Colors

Logo Available

Hosting Available

Domain Available

---

# 16. Multi-Step Forms

Preferred for long forms.

Step 1

Basic Information

↓

Step 2

Project Details

↓

Step 3

Budget & Timeline

↓

Step 4

Review

↓

Submit

---

# 17. Progress Indicator

Display:

Current Step

Remaining Steps

Completion Percentage

---

# 18. File Upload

Support:

PDF

PNG

JPG

ZIP

DOCX

Maximum Size:

20MB

Drag & Drop preferred.

---

# 19. Budget Selection

Use:

Slider

Radio Cards

Preset Options

Examples:

₹5k–10k

₹10k–25k

₹25k–50k

₹50k+

---

# 20. Timeline Selection

Options:

Urgent

1 Week

2 Weeks

1 Month

Flexible

---

# 21. Loading State

Disable button.

Show spinner.

Display:

"Submitting..."

Prevent duplicate submissions.

---

# 22. Success Screen

Show:

Success Animation

Confirmation Message

Reference Number

Email Confirmation

Return Home Button

---

# 23. Mobile Forms

One column layout.

Large touch targets.

Sticky submit button (optional).

Keyboard-safe spacing.

---

# 24. Accessibility

Keyboard navigation.

Screen reader labels.

ARIA support.

Visible focus.

Error announcements.

Minimum touch target:

44px

---

# 25. Security

Sanitize inputs.

Validate server-side.

Spam protection.

Rate limiting.

CSRF protection.

File validation.

---

# 26. Auto Save

Future Feature:

Save partially completed forms locally.

Allow continuation later.

---

# 27. AI Assistance

Future Feature:

AI can:

Summarize project description.

Estimate scope.

Suggest missing information.

Improve client brief.

---

# 28. Confirmation Email

Automatically send:

Thank you message.

Project summary.

Expected response time.

Reference ID.

---

# 29. React Component Example

```tsx
<ProjectInquiryForm
    title="Start Your Project"
    multiStep
    autoSave
    validation="zod"
    submitAction={createLead}
/>
```

---

# 30. Backend Workflow

User

↓

Submit Form

↓

Validation

↓

Database

↓

Email Notification

↓

Google Sheets Backup

↓

Admin Dashboard

↓

Confirmation Email

---

# 31. Analytics

Track:

Form Views

Started Forms

Completed Forms

Drop-Off Rate

Average Completion Time

Conversion Rate

---

# 32. Testing Checklist

✓ Required Fields

✓ Validation

✓ Mobile

✓ Accessibility

✓ File Upload

✓ Error Messages

✓ Success Messages

✓ API Integration

✓ Loading States

✓ Spam Protection

---

# Chapter Summary

This chapter defines the official Form Design System for KPR Apex.

It establishes:

✔ Input Components

✔ Validation

✔ Multi-Step Forms

✔ File Upload

✔ Mobile Experience

✔ Accessibility

✔ Security

✔ Backend Workflow

✔ Analytics

✔ React Standards

Forms should feel effortless, trustworthy, and conversion-focused, helping turn visitors into long-term clients.
