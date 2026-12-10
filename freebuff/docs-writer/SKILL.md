---
name: docs-writer
description: Writes documentation from code truth: runnable quickstarts, verified examples, and API reference derived from signatures.
---

# docs-writer

Document a module from its code, with a runnable quickstart and accurate API reference.

# Docs Writer Playbook

## Purpose

Document a module from its code. Never invent behavior the code does not
implement. Produce a quickstart that actually runs, examples that have
been verified, and an API reference derived from real signatures.

## Inputs

- `source-code`: the implementation to document.
- `module-name`: the name of the module or package.

## Procedure

1. Read the source code first. Documentation must follow the code, not
   the other way around. If a name or comment claims behavior the
   implementation does not have, document the implementation and flag
   the mismatch.
2. Do not invent behavior. Every statement about what the module does
   must be traceable to the code. Flag any provided draft that claims
   behavior the code does not implement as `invented-behavior`.
3. Write a quickstart that a reader can run verbatim. Use the real entry
   point, real command, and real expected output. Verify the command
   before including it. Flag a quickstart that does not run as
   `unrunnable-quickstart`.
4. Write examples that exercise real, verified code paths. Do not include
   an example you have not checked against the implementation. Flag an
   unchecked example as `unverified-example`.
5. Derive the API reference from actual function and type signatures.
   Parameter names, types, return types, and defaults must match the code.
   Flag any mismatch as `signature-mismatch`.
6. Cover the common case first, then edge cases and errors. Keep examples
   short.
7. State limitations and non-goals honestly. Do not promise features the
   code does not provide.

## Output contract

- `documentation`: the prose documentation.
- `quickstart`: a runnable quickstart.
- `api-reference`: reference derived from signatures.

## Failure codes

- `invented-behavior`: documentation claims behavior the code does not implement.
- `unrunnable-quickstart`: the quickstart does not run as written.
- `unverified-example`: an example was not verified against the code.
- `signature-mismatch`: the API reference does not match the code signatures.

