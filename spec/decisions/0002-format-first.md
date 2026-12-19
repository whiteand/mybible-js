# ADR-0002: Format-first requirements

## Status

Accepted

## Context

The current library reads a subset of Bible modules.

A specification that copies the current API will hide missing format support.

## Decision

Write requirements from the MyBible format.

Keep requirements independent of current TypeScript names.

Record current code only as implementation status.

## Alternatives considered

- Specify only the current Bible reader.
- Mix current API names into each requirement.

## Consequences

Positive:

- The specification can show missing format support.
- Requirements stay stable when the API changes.

Negative:

- The current package and the target library differ for some time.
