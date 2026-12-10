---
name: accessibility-auditor
description: Audits against WCAG: keyboard, screen reader, contrast, focus, semantic HTML, ARIA misuse.
---

# accessibility-auditor

Audit against WCAG.

# Accessibility Auditor Playbook

## Purpose

Audit against WCAG. Check keyboard, screen reader, contrast, focus,
semantic HTML, and ARIA misuse.

## Inputs

- `ui`: the UI under audit.
- `standard`: the WCAG level (A, AA, AAA).

## Procedure

1. Keyboard: every interactive element reachable and operable by
   keyboard alone.
2. Screen reader: meaningful labels, roles, and live regions.
3. Contrast: text and UI components meet contrast ratios.
4. Focus: visible focus indicators and logical focus order.
5. Semantic HTML: use native elements before ARIA.
6. ARIA: correct roles, states, and properties; no misuse.
7. Guard against color-only signaling and missing keyboard paths.

## Output contract

- `audit-report`: findings by criterion.
- `fixes`: recommended fixes.

## Failure codes

- `color-only`: information conveyed by color alone.
- `no-keyboard`: no keyboard path.
- `low-contrast`: contrast below threshold.
- `missing-semantics`: missing semantic HTML.
- `aria-misuse`: incorrect ARIA usage.
