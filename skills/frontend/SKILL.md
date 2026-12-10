---
name: frontend
description: Builds UI from the design's intent: accessibility, responsive states, no dead buttons.
---

# frontend

Implement UI from the design's intent.

# Frontend Playbook

## Purpose

Build UI from the design's intent. Provide accessibility (labels, focus,
contrast), responsive states (loading, empty, error), and no dead
buttons.

## Inputs

- `design`: the design or mockup to implement.
- `component-spec`: the component requirements and states.

## Procedure

1. Implement the design's intent, not a pixel-perfect copy. Match
   hierarchy, spacing, and interaction.
2. Accessibility first: every interactive element has an accessible
   name (label, aria-label, or visible text). Focus order follows visual
   order. Contrast meets WCAG AA.
3. Provide all states: loading, empty, error, and success. A component
   with only the happy path is incomplete.
4. No dead buttons: every button, link, and control does something
   observable. Remove or wire controls that do nothing.
5. Keyboard support: all actions reachable and operable by keyboard.
6. Responsive behavior: layout adapts to small screens without horizontal
   scroll for primary content.
7. Announce dynamic changes to assistive tech where needed.

## Output contract

- `component`: the implemented component.
- `accessibility-checklist`: the accessibility checks performed.

## Failure codes

- `unlabeled-control`: an interactive element lacks an accessible name.
- `missing-state`: a loading, empty, or error state is missing.
- `dead-button`: a control does nothing.
- `low-contrast`: text or control fails contrast requirements.
- `keyboard-inaccessible`: an action is not keyboard operable.
