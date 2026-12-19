# ADR-0004: Lookup index scope

## Status

Accepted

## Context

Dictionary modules can contain lookup tables.

MyBible also builds a lookup database for all downloaded dictionaries.

That generated database is not a module file.

## Decision

Specify both the module lookup tables and the generated lookup database.

Require a reader to read module lookup tables.

Allow the library to generate a lookup database.

Do not require lookup generation in the first Bible read work.

## Alternatives considered

- Specify only module files.
- Require lookup generation before other module readers.

## Consequences

Positive:

- The specification covers the full dictionary format.
- Early work can stay on module files.

Negative:

- Lookup generation remains a later capability.
