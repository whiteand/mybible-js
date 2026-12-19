# ADR-0003: Read and write scope

## Status

Accepted

## Context

Complete support can mean read support, write support, or both.

The current library is read-only.

## Decision

Track read support and write support as separate capabilities.

Do not call the library complete for write support until writers exist.

Keep the default open mode read-only.

## Alternatives considered

- Specify read support only.
- Require write support in the first completeness target.

## Consequences

Positive:

- Status stays honest.
- Read work can finish before write work starts.

Negative:

- The capability matrix has more columns.
