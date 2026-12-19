# ADR-0001: Specification location

## Status

Accepted

## Context

The strategy document proposed a `docs/` tree.

The strategy document already lives in `spec/`.

The project needs one place for the specification.

## Decision

Keep the specification under `spec/`.

Keep [../README.md](../README.md) as the strategy document.

Use [../index.md](../index.md) as the documentation entry point.

## Alternatives considered

- Put the specification under `docs/`.
- Put the specification under `spec/` and add a `docs/` index.

## Consequences

Positive:

- The strategy and the specification stay together.
- Readers find one documentation root.

Negative:

- The strategy text still uses some older `docs/` wording outside the tree.
