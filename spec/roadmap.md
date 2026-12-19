# Development roadmap

This roadmap lists requirement IDs.

This roadmap does not restate the requirement text.

See [requirements.md](requirements.md).

See [capabilities.md](capabilities.md) for status.

## 1. Phase 1 — Finish Bible read

Requirements:

- CORE-001, CORE-002, CORE-003, CORE-004, CORE-005, CORE-006, CORE-007, CORE-008, CORE-009, CORE-010
- INFO-001, INFO-002, INFO-003
- VERSE-001, VERSE-002, VERSE-003
- BIBLE-001, BIBLE-002, BIBLE-003, BIBLE-004, BIBLE-005, BIBLE-006, BIBLE-007, BIBLE-008, BIBLE-009, BIBLE-010, BIBLE-011, BIBLE-012
- CORE-015, CORE-016

Dependencies: none.

Completion: Bible identify and read capabilities are Tested.

## 2. Phase 2 — HTML content

Requirements:

- CORE-011, CORE-012, CORE-013, CORE-014
- HTML-001, HTML-002

Dependencies: Phase 1 INFO and markup work.

## 3. Phase 3 — Commentaries

Requirements:

- COMM-001, COMM-002, COMM-003, COMM-004, COMM-005

Dependencies: Phase 2 HTML content.

## 4. Phase 4 — Subheadings and cross references

Requirements:

- SUBH-001, SUBH-002, SUBH-003, SUBH-004
- XREF-001, XREF-002, XREF-003, XREF-004

Dependencies: Phase 1 book numbers.

## 5. Phase 5 — Dictionary read and lookup

Requirements:

- DICT-001, DICT-002, DICT-003, DICT-004, DICT-005, DICT-006, DICT-007, DICT-008, DICT-009
- LOOKUP-001, LOOKUP-002, LOOKUP-003

Dependencies: Phase 2 HTML content.

## 6. Phase 6 — Reading plans and devotions

Requirements:

- PLAN-001, PLAN-002, PLAN-003
- DEVO-001, DEVO-002, DEVO-003

Dependencies: Phase 2 HTML content for devotions.

## 7. Phase 7 — Bundles

Requirements:

- CORE-020
- BUNDLE-001, BUNDLE-002, BUNDLE-003

Dependencies: module readers for contained files.

## 8. Phase 8 — Validation

Requirements:

- CORE-019
- BIBLE-014, DICT-011, SUBH-006, XREF-006, COMM-007, PLAN-005, DEVO-005, BUNDLE-005

Dependencies: the matching reader for each type.

## 9. Phase 9 — Write support

Requirements:

- CORE-017, CORE-018
- INFO-004
- BIBLE-013, DICT-010, SUBH-005, XREF-005, COMM-006, PLAN-004, DEVO-004, BUNDLE-004

Dependencies: validation for the same type.

## 10. Current status

Bible identify and read capabilities are Tested.

The library can start Phase 2.

All other module types are Not started.

Write support is Not started.
