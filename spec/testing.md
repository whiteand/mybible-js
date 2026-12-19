# Testing strategy

## 1. Purpose

Tests verify the requirements in [requirements.md](requirements.md).

A requirement is not complete until a test covers it.

## 2. Test types

- Unit tests check one function or one parser.
- Integration tests open a temporary SQLite module.
- Conformance tests check the format rules in this specification.
- Compatibility tests use real modules that stay local.

## 3. Fixture rules

1. Create a temporary SQLite file for a database test.
2. Delete that file after the test.
3. Do not commit module files.
4. Do not read the `sources/` directory in tests.

## 4. Malformed files

Write tests for these cases:

- A path with the wrong suffix
- A missing file
- A missing required table
- An invalid `info` value
- An unknown verse tag
- A broken ZIP bundle

## 5. Round-trip tests

When write support exists, do these steps:

1. Write a module.
2. Read the module.
3. Compare the result with the source data.

Keep unknown tables and unknown `info` keys in the round trip.

## 6. Compatibility tests

Use representative local modules for each type.

Record known limitations in [capabilities.md](capabilities.md).

Do not add those module files to Git.

## 7. Current test map

| Requirement | Current tests                                                     |
| ----------- | ----------------------------------------------------------------- |
| CORE-001    | `src/bibleModulePath.test.ts`                                     |
| CORE-002    | `src/bibleModulePath.test.ts`, `src/node/readBibleModule.test.ts` |
| CORE-003    | `src/bibleModulePath.test.ts`, `src/node/readBibleModule.test.ts` |
| CORE-004    | `src/node/readBibleModule.test.ts`                                |
| CORE-005    | `src/node/readBibleModule.test.ts`                                |
| CORE-006    | `src/node/readBibleModule.test.ts`, `src/bibleModuleInfo.test.ts` |
| CORE-015    | `src/bookNumber.test.ts`                                          |
| INFO-002    | `src/bibleModuleInfo.test.ts`                                     |
| VERSE-001   | `src/html/*.test.ts`                                              |
| VERSE-002   | `src/html/htmlToStream.test.ts`, `src/html/streamToHtml.test.ts`  |
| VERSE-003   | `src/strongLanguage.test.ts`                                      |
| BIBLE-001   | `src/bibleModulePath.test.ts`                                     |
| BIBLE-002   | `src/bibleModuleInfo.test.ts`, `src/node/readBibleModule.test.ts` |
| BIBLE-003   | `src/getBookBy*.test.ts`, `src/node/readBibleModule.test.ts`      |
| BIBLE-004   | `src/getVerse.test.ts`, `src/getVerseBy.test.ts`                  |
| BIBLE-005   | `src/node/readBibleModule.test.ts`                                |
| BIBLE-011   | `src/html/*.test.ts`                                              |

Current tests do not cover the other module types.

Current tests do not cover write support.

## 8. Completion criteria

A capability is Complete only when [capabilities.md](capabilities.md) says so.

That status needs implementation, tests, format verification, and known limitations.
