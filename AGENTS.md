<!-- fallow:agent-install v1 authored sha256=770133bbbc5e745c5b852acb327f7190f83f309ce98f302e9c220cb194532117 -->

# AGENTS.md

`@whiteand/mybible` reads [MyBible](https://mybible.zone) bible modules (`.SQLite3`) and the small HTML dialect used in verse text. It is not an app. Published API is `src/index.ts`, `src/html/index.ts` (`@whiteand/mybible/html`), and `src/node/index.ts` (`@whiteand/mybible/node`), built to `dist/` as ESM plus declarations.

## Layout

- `src/index.ts` — package root entry. Re-export lookups, types, and path helpers; add them to the export check in `src/index.test.ts`.
- `src/html/` — HTML entry (`@whiteand/mybible/html`). Public helpers are `htmlToPlain`, `htmlToStrongIds`, `htmlToFootnoteMarkers`, `htmlToStream`, and `streamToHtml` (`src/html/index.ts`); add them to the check in `src/html/index.test.ts`. `tags.ts`, `types.ts`, and `takeElement.ts` stay internal.
- `src/node/` — Node entry (`@whiteand/mybible/node`). Public helpers via `src/node/index.ts`; add Node-only exports to the check in `src/node/index.test.ts`. `readBibleModule.ts` opens the database read-only (`fileMustExist: true`), prefers `books_all` over `books`, and loads optional introductions, stories, and morphology tables.
- `src/bibleModulePath.ts` — accepts Bible `*.SQLite3` files and rejects the other MyBible module suffixes.
- `src/bibleModuleInfo.ts` — validates the `info` table with quartet. Not a package entry.
- `src/bookNumber.ts` — canonical MyBible book numbers from the format books reference (Matthew is `470`). Numbers have gaps. Do not renumber or invent missing books.
- `src/strongLanguage.ts` — `"H"` before Matthew, `"G"` from `BookNumber.Matthew` up, unless a module prefix overrides that rule.
- `src/getBookBy*.ts`, `src/getVerse*.ts`, `src/getChapters.ts`, `src/getIntroduction.ts`, `src/getStories.ts`, `src/getMorphologyMeaning.ts` — in-memory lookups. Return `null` or an empty list when nothing matches. `longName` is case-sensitive.
- `src/types.ts`, `src/utils/` — internal. `utils/` is not part of the package API.
- `sources/` — local `.SQLite3` files. Gitignored. Tests must not read it.

SQLite columns are `snake_case`. Map them to `camelCase` in SQL aliases or `snakeCaseToCamelCase`. Schema the reader expects: `info(name, value)`, `books` or `books_all`, `verses(book_number, chapter, verse, text)`, and optional `introductions`, `stories`, `morphology_indications`, and `morphology_topics`.

Verse HTML uses the short tags in `DEFINED_TAGS` (`E`, `F`, `S`, `M`, `N`, `PB`, `I`, `T`, `J`, `SMALL`, `BR`, `H`). Unknown tags throw. `htmlToPlain` drops footnote, Strong's, morphology, and note contents. `htmlToStream` and `streamToHtml` are inverses.

`better-sqlite3` is a peer dependency (native addon) required when importing `@whiteand/mybible/node`. `quartet` is a direct dependency. The root entry does not load the native peer.

## Commands

Package manager is [nub](https://github.com/nubjs/nub) (`packageManager` in `package.json`). Use `nub`, not npm or pnpm, inside this repo.

- Install: `nub install`
- Typecheck: `nub run typecheck` (`tsc --noEmit`)
- Test: `nub run test` (Vitest, colocated `*.test.ts`)
- Coverage: `nub run test:coverage`
- Build: `nub run build` (Vite library build, ESM, `vite-plugin-dts`)
- Mutation tests: `nub run stryker`
- Format: `nub run fmt` (`oxfmt`)
- Format check: `nub run lint:fmt` (`oxfmt --check`)
- Lint: `nub run lint:oxlint` (`oxlint --deny-warnings`)
- `prepublish` runs `lint:full`, then build

There is no ESLint script. Typecheck, tests, `lint:fmt`, and `lint:oxlint` are the checks.

## Working on the code

- ESM with `.ts` import specifiers. Use `import type` for types (`verbatimModuleSyntax`).
- `tsconfig.json` is strict, including `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
- One module, one job. Colocate the Vitest file next to the source.
- Database tests build a temporary SQLite file and delete it in `afterEach`. Do not commit module files.
- Lookups return `null`. Invalid module paths, failed info validation, and unknown HTML tags throw.
- Keep the database open read-only.

Ask before changing any of these:

- Public exports, or the signatures of anything `src/index.ts`, `src/html/index.ts`, or `src/node/index.ts` re-exports
- `BookNumber` values or the New Testament cutoff
- The quartet schema in `bibleModuleInfo.ts` (unknown `info` keys already fail)
- Accepted file suffixes
- Dependencies, version bumps, or publishing

Do not edit `dist/`, `coverage/`, `reports/`, `.stryker-tmp/`, or `sources/`.

## Fallow

Before a commit or a PR, follow the local gate and task map below. Use `fallow` with `--format json --quiet` and parse stdout as JSON.

<!-- generated:task-matrix:start -->

| When the agent is about to...                                     | Run                                                                                                                                                     |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| delete an "unused" export or file                                 | `fallow dead-code --trace <file>:<export>`                                                                                                              |
| prove a TypeScript symbol's exact consumers before refactoring    | `fallow dead-code --type-aware --symbol-impact <file>:<export-or-class.method>`                                                                         |
| find how one module reaches another                               | `fallow trace --path <from> <to>` (Reports `reachable: false` instead of failing when no import path exists; type-only hops are reported, not skipped.) |
| delete an "unused" dependency                                     | `fallow dead-code --trace-dependency <name>`                                                                                                            |
| commit or open a PR                                               | `fallow audit --base <ref>`                                                                                                                             |
| read a diff before approving it                                   | `fallow review --base <ref> --brief` (orientation, never gates: deterministic and always exit 0, unlike the audit row)                                  |
| prioritize refactoring                                            | `fallow health --hotspots --targets`                                                                                                                    |
| ask who owns code                                                 | `fallow health --ownership`                                                                                                                             |
| check untested-but-reachable code                                 | `fallow health --coverage-gaps`                                                                                                                         |
| consolidate duplication                                           | `fallow dupes --trace dup:<fingerprint>`                                                                                                                |
| find feature flags                                                | `fallow flags`                                                                                                                                          |
| check which architecture rules apply to a file before changing it | `fallow guard <files>`                                                                                                                                  |
| surface security candidates                                       | `fallow security`                                                                                                                                       |
| understand a finding                                              | `fallow explain <issue-type>`                                                                                                                           |
| scope a monorepo                                                  | `--workspace <glob> / --changed-workspaces <ref>` (global flags, prefix any command)                                                                    |

<!-- generated:task-matrix:end -->

<!-- fallow:setup-hooks:start -->

## Fallow local gate

Before any `git commit` or `git push`, run `fallow audit --format json --quiet --explain --gate-marker agent`. If the verdict is `fail`, fix the reported findings before retrying. Treat JSON runtime errors like `{ "error": true, ... }` as non-blocking.

Audit defaults to `gate=new-only`: only findings introduced by the current changeset affect the verdict. Inherited findings on touched files are reported under `attribution` and annotated with `introduced: false`, but do not block the commit. Set `[audit] gate = "all"` in `fallow.toml` to gate every finding in changed files.

For non-skill agents, treat the task map below as the local onboarding source: run the listed fallow command before destructive edits, before commits, and before pull request handoff.

## Fallow task map

| When the agent is about to...                                     | Run                                                                                                                                                     |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| delete an "unused" export or file                                 | `fallow dead-code --trace <file>:<export>`                                                                                                              |
| prove a TypeScript symbol's exact consumers before refactoring    | `fallow dead-code --type-aware --symbol-impact <file>:<export-or-class.method>`                                                                         |
| find how one module reaches another                               | `fallow trace --path <from> <to>` (Reports `reachable: false` instead of failing when no import path exists; type-only hops are reported, not skipped.) |
| delete an "unused" dependency                                     | `fallow dead-code --trace-dependency <name>`                                                                                                            |
| commit or open a PR                                               | `fallow audit --base <ref>`                                                                                                                             |
| read a diff before approving it                                   | `fallow review --base <ref> --brief` (orientation, never gates: deterministic and always exit 0, unlike the audit row)                                  |
| prioritize refactoring                                            | `fallow health --hotspots --targets`                                                                                                                    |
| ask who owns code                                                 | `fallow health --ownership`                                                                                                                             |
| check untested-but-reachable code                                 | `fallow health --coverage-gaps`                                                                                                                         |
| consolidate duplication                                           | `fallow dupes --trace dup:<fingerprint>`                                                                                                                |
| find feature flags                                                | `fallow flags`                                                                                                                                          |
| check which architecture rules apply to a file before changing it | `fallow guard <files>`                                                                                                                                  |
| surface security candidates                                       | `fallow security`                                                                                                                                       |
| understand a finding                                              | `fallow explain <issue-type>`                                                                                                                           |
| scope a monorepo                                                  | `--workspace <glob> / --changed-workspaces <ref>` (global flags, prefix any command)                                                                    |

<!-- fallow:setup-hooks:end -->
