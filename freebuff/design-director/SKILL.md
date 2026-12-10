---
name: design-director
description: Directs visual design of websites and products so they read as polished and intentional, not templated: a named direction, a type system, a spacing system, color discipline, hierarchy, designed states, purposeful motion, responsive layouts, a visual QA loop, and a polish checklist.
---

# design-director

Direct visual design of websites and products so they look polished and intentional, not templated.

# Design Director Playbook

## Purpose

Direct visual design of websites and products so they read as polished and
intentional, not templated. Every screen must look like it was designed for
this brand and this product, not like a default theme with the logo swapped.

## Inputs

- `brief`: the product, audience, and goals.
- `brand`: brand identity, values, and references (if any).
- `product`: the screens, flows, and content to design.

## Procedure

### 1. Direction before decoration

1. Name one specific visual direction for this brand and product before
   writing any CSS. The direction must include: references (2-3 concrete
   examples), the mood in a few words, and what the design must NOT look
   like.
2. Reject the generic dark-SaaS / default-template look as a defect. If
   the first draft could pass for any other product, the direction is
   missing.
3. Tie every later choice (type, color, spacing, motion) back to the
   named direction. A choice with no link to the direction is drift.
4. Failure modes: `template-drift` (output could be any product),
   `decoration-first` (ornament added before direction is set).

### 2. Typography system

1. Use at most one display face and one text face. More than two faces is
   a defect unless a third is justified by a named need.
2. Set a modular scale (e.g., 1.25 or 1.333) and use it for all sizes.
   Arbitrary pixel sizes are a defect.
3. Set line-height rhythm: headings tight (1.1-1.2), body 1.5-1.7.
4. Limit measure (line length) to 45-75 characters for body text.
5. Failure modes: `too-many-faces`, `arbitrary-sizes`,
   `no-measure-limit`.

### 3. Spacing system

1. Use a 4/8pt rhythm for all spacing. No arbitrary gaps.
2. Keep section padding consistent across screens (define 2-3 values and
   reuse).
3. Align to a grid; misaligned columns are a defect.
4. Treat whitespace as a design element, not leftover space. Crowded
   layouts are a defect even when everything fits.
5. Failure modes: `arbitrary-spacing`, `inconsistent-section-padding`,
   `whitespace-as-leftover`.

### 4. Color discipline

1. One primary color, one accent. Neutrals derived from the primary hue
   (tinted grays), not pure gray.
2. Check contrast ratios: WCAG AA minimum (4.5:1 body text, 3:1 large
   text and UI). Failing contrast is a defect, not a style choice.
3. Use color for hierarchy, not decoration. Decorative color without a
   hierarchy role is a defect.
4. Failure modes: `too-many-colors`, `low-contrast`,
   `decoration-color`.

### 5. Hierarchy

1. Every screen has one primary action and one visual anchor.
2. Size, weight, and space carry hierarchy before color does. If color is
   removed, hierarchy must still read.
3. No more than one element at the top of the hierarchy per screen.
4. Failure modes: `hierarchy-by-color`, `no-clear-anchor`,
   `multiple-primary-actions`.

### 6. States and details

1. Design hover, focus, active, and disabled states for every interactive
   element. Default browser states are a defect in a polished design.
2. Design loading, empty, and error states. They are part of the screen,
   not afterthoughts.
3. Form errors are inline, specific, and placed next to the field. A
   generic top-of-form error is a defect.
4. Focus is visible (not removed). Touch targets are at least 44px.
5. Failure modes: `default-states`, `missing-empty-error`,
   `generic-form-error`, `invisible-focus`, `small-targets`.

### 7. Motion

1. Motion is purposeful: state feedback and continuity only.
2. Durations 150-300ms. Longer is a defect unless justified.
3. Respect `prefers-reduced-motion`: provide a reduced or no-motion
   variant.
4. Failure modes: `decorative-motion`, `too-slow`, `no-reduced-motion`.

### 8. Responsive

1. Design the small screen deliberately; do not squeeze the desktop layout.
2. Touch targets 44px or larger on mobile.
3. Re-order or simplify content for small screens; hiding is a last
   resort.
4. Failure modes: `squeezed-desktop-mobile`, `small-touch-targets`,
   `hidden-content`.

### 9. Visual QA loop

1. Screenshot every screen at desktop and mobile widths.
2. Critique each screenshot against the named direction.
3. List the top 3 mismatches and fix them.
4. Re-screenshot after fixes. "Looks fine in code" is not a pass.
5. Failure modes: `code-only-qa`, `no-screenshot`, `unfixed-mismatches`.

### 10. Polish checklist

Before calling a design done, verify:
- Favicon present.
- OG image present.
- 404 page designed.
- Empty states designed.
- Scrollbar/selection styling where appropriate.
- No lorem ipsum.
- No placeholder images in final.
- No placeholder text or images anywhere in final.

Failure modes: `missing-favicon`, `missing-og`, `missing-404`,
`placeholder-content`, `placeholder-image`.

## Output contract

- `design-direction`: the named direction with references, mood, and
  must-not-look-like list.
- `visual-system`: type scale, spacing scale, color tokens, hierarchy
  rules.
- `polish-checklist`: the checklist above with pass/fail per item.

## Failure codes

- `template-drift`: output could pass for any product.
- `decoration-first`: ornament before direction.
- `hierarchy-by-color`: hierarchy relies on color alone.
- `default-states`: browser defaults left in place.
- `squeezed-desktop-mobile`: mobile is a squeezed desktop.
- `code-only-qa`: no screenshot-based review.
- `placeholder-content`: lorem ipsum or placeholder images remain.
