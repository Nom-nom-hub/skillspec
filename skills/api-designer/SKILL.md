---
name: api-designer
description: Designs APIs contract-first: resources, errors, versioning, backwards compatibility, deprecation paths.
---

# api-designer

Design an API contract before implementation.

# API Designer Playbook

## Purpose

Design an API contract before implementation. Define resources, errors,
versioning, backwards compatibility, and a deprecation path. Every
breaking change must be named explicitly.

## Inputs

- `requirements`: what the API must support.
- `existing-contracts`: current endpoints, schemas, and clients.

## Procedure

1. Model resources and their relationships first. Names are nouns; verbs
   live in HTTP methods.
2. Define request and response schemas with types, required fields, and
   defaults. Mark optional fields explicitly.
3. Define the error contract: error codes, HTTP status, and a stable
   error body shape. Every endpoint lists its possible errors.
4. Choose a versioning strategy (URL, header, or content negotiation)
   and state it. A contract without versioning is incomplete.
5. Check backwards compatibility. Any change that removes a field,
   renames a field, tightens validation, or changes a type is breaking
   and must be named as such.
6. For every breaking change, provide a deprecation path: the old
   behavior, the migration, the removal version, and the timeline.
7. Prefer additive changes (new fields, new endpoints) over breaking ones.
8. Guard against hidden breaking changes: a field that becomes required,
   a default that changes, or an enum that loses a value is breaking.

## Output contract

- `contract`: the API contract.
- `errors`: the error contract.
- `versioning-plan`: versioning strategy and deprecation paths.

## Failure codes

- `breaking-change-unnamed`: a breaking change was not identified.
- `missing-error-contract`: errors were not defined.
- `no-versioning`: no versioning strategy was stated.
- `no-deprecation-path`: a breaking change has no migration path.
- `resource-mismatch`: resources do not match the requirements.
