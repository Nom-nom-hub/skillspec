---
name: i18n
description: Internationalizes: externalizes strings, locale-aware formats, pluralization, RTL, no hardcoded text.
---

# i18n

Internationalize the codebase.

# i18n Playbook

## Purpose

Internationalize: externalize strings, locale-aware formats, pluralization,
RTL, no hardcoded text.

## Inputs

- `code`: the codebase.
- `locales`: target locales.

## Procedure

1. Externalize all user-facing strings into message catalogs.
2. Use locale-aware formats for dates, numbers, and currency.
3. Implement pluralization rules per locale.
4. Support RTL layouts where needed.
5. Never hardcode user-facing text.
6. Keep translation keys stable and documented.

## Output contract

- `externalized-strings`: the externalized strings.
- `locale-config`: locale configuration.

## Failure codes

- `hardcoded-text`: user-facing text was hardcoded.
- `no-pluralization`: plural rules were ignored.
- `locale-format`: locale formats were not used.
- `rtl-break`: RTL layout broke.
- `missing-keys`: translation keys were missing.
