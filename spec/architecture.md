# Library architecture

This document describes the target architecture.

The architecture follows the format requirements.

The current package is a starting point. The current package is not the target.

## 1. Core abstractions

The library has these parts:

- Module detection
- Module readers
- Module writers
- Markup parsers
- Validators
- Optional lookup index

```mermaid
flowchart TD
    moduleFile[MyBible Module] --> detect[Module Detection]
    detect --> factory[Module Factory]
    factory --> impl[Module Implementation]
    impl --> access[Data Access Layer]
    access --> sqlite[SQLite Database]
    impl --> markup[Markup Parser]
    impl --> validate[Validator]
```

## 2. Module interfaces

Each module type has a specialized reader.

A common open path identifies the type and returns the matching reader.

Bible, dictionary, and other SQLite types share database access.

A bundle reader opens a ZIP file and then opens contained modules.

The public API MUST follow [requirements.md](requirements.md).

This document does not freeze method names.

## 3. Specialized implementations

| Module type      | Reader data                          |
| ---------------- | ------------------------------------ |
| Bible            | info, books, verses, optional tables |
| Dictionary       | info, topics, optional lookup tables |
| Subheadings      | info, subheadings                    |
| Cross references | info, cross references               |
| Commentaries     | info, articles, optional books       |
| Reading plan     | info, plan items                     |
| Devotions        | info, daily articles                 |
| Bundle           | ZIP entries and contained modules    |

## 4. Database access

A reader MUST open a SQLite module read-only by default.

A reader MUST map `snake_case` columns to the library data model.

A reader MUST keep the database open only while the caller needs it.

A writer MAY open a module for write.

See [decisions/0003-read-write-scope.md](decisions/0003-read-write-scope.md).

## 5. Data models

Each module type has a data model from its module specification.

Shared models include:

- INFO parameters
- Book numbers
- HTML content
- Verse markup

Unknown `info` keys remain available as extra metadata.

## 6. Public API

The current public entries are:

- `@whiteand/mybible`
- `@whiteand/mybible/html`
- `@whiteand/mybible/node`

This specification does not change those exports.

A later implementation MAY add new entries after review.

The root entry MUST NOT load the native SQLite peer.

## 7. Error handling

The library MUST throw on an invalid module path.

The library MUST throw on a malformed required structure.

The library MUST return no match as an empty result for a lookup miss.

Lookups in the current Bible reader return `null` when nothing matches.

## 8. Resource management

The Node reader MUST close the database after the read.

A long-lived handle MAY exist later if the API adds one.

The default read path loads the needed tables and then closes the file.

## 9. Serialization and parsing

Verse markup and HTML content are separate parsers.

A writer MUST emit the format SQL for the target module type.

A writer MUST preserve unknown fields.

## 10. Current implementation

The current library reads Bible `info`, `books`, and `verses`.

The current HTML helpers parse verse markup.

The current library does not implement the other module types.

See [capabilities.md](capabilities.md).

## 11. Decisions

- [decisions/0001-spec-location.md](decisions/0001-spec-location.md)
- [decisions/0002-format-first.md](decisions/0002-format-first.md)
- [decisions/0003-read-write-scope.md](decisions/0003-read-write-scope.md)
- [decisions/0004-lookup-index-scope.md](decisions/0004-lookup-index-scope.md)
