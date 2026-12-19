# Requirements

Each requirement is one sentence.

Each requirement cites a YAML source key.

Read support and write support are separate.

## 1. Core requirements

- CORE-001: The library MUST identify a module type from the file name. Source: `general.module_files`, `general.module_types`.
- CORE-002: The library MUST reject a path that is not a known module file. Source: `general.module_files`.
- CORE-003: The library MUST take the module abbreviation from the file name. Source: `general.module_files`.
- CORE-004: The library MUST open a SQLite module. Source: `general.overview`.
- CORE-005: The library MUST open a SQLite module read-only by default. Source: library reliability rule.
- CORE-006: The library MUST read the `info` table. Source: `info_table`.
- CORE-007: The library MUST keep unknown `info` parameter names. Source: `info_table`.
- CORE-008: The library MUST NOT fail a read only because an optional table is absent. Source: optional tables in each module section.
- CORE-009: The library MUST report a malformed module as an error. Source: library reliability rule.
- CORE-010: The library MUST release database resources after use. Source: library reliability rule.
- CORE-011: The library MUST read `content_fragments` when that table is present. Source: `content_fragments`.
- CORE-012: The library MUST parse HTML content for dictionary, commentary, and devotion text. Source: `html_content`.
- CORE-013: The library MUST expand `INCLUDE` comments before it interprets HTML content. Source: `html_content.features.fragment_includes`.
- CORE-014: The library MUST prevent recursive fragment includes. Source: `html_content.features.fragment_includes`.
- CORE-015: The library MUST use the canonical book numbers. Source: `bible_module.books.books_reference`.
- CORE-016: The library MUST NOT invent a book number that the format does not define. Source: `bible_module.books.books_reference`.
- CORE-017: A writer MUST create the required tables for the target module type. Source: module SQL in each section.
- CORE-018: A writer MUST preserve unknown tables and unknown `info` keys. Source: library compatibility rule.
- CORE-019: The library MUST validate module structure. Source: module SQL and required fields.
- CORE-020: The library MUST identify a bundle from the `.bundle.zip` suffix. Source: `general.module_types`.

## 2. INFO requirements

- INFO-001: The library MUST read each common `info` parameter in [shared/info-table.md](shared/info-table.md). Source: `info_table.common_parameters`.
- INFO-002: The library MUST accept `language` values that follow the format language rules. Source: `info_table.common_parameters.language`.
- INFO-003: The library MUST treat a missing boolean parameter as the format default. Source: `info_table` and module parameter defaults.
- INFO-004: A writer MUST write boolean parameters as `true` or `false`. Source: `info_table`.

## 3. HTML and verse markup requirements

- HTML-001: The library MUST parse the HTML hyperlink targets in [shared/html-content.md](shared/html-content.md). Source: `html_content.features`.
- HTML-002: The library MUST parse highlight color indexes and theme keywords. Source: `html_content.features.highlight_colors`.
- VERSE-001: The library MUST parse each verse tag in [shared/verse-markup.md](shared/verse-markup.md). Source: `bible_module.verses.embedded_tags`.
- VERSE-002: The library MUST keep verse markup when the caller asks for source text. Source: `bible_module.verses`.
- VERSE-003: The library MUST derive Strong's language from the book number, unless `strong_numbers_prefix` is set. Source: `bible_module.verses.embedded_tags`, `bible_module.info.strong_numbers_prefix`.

## 4. Bible requirements

- BIBLE-001: The library MUST recognize a Bible module. Source: `general.module_types`.
- BIBLE-002: The library MUST read Bible module metadata. Source: `bible_module.info`.
- BIBLE-003: The library MUST enumerate books. Source: `bible_module.books`.
- BIBLE-004: The library MUST retrieve a Bible verse by book number, chapter number, and verse number. Source: `bible_module.verses`.
- BIBLE-005: The library MUST return Bible verses in book, chapter, and verse order. Source: `bible_module.verses`.
- BIBLE-006: The library MUST read `books_all` when that table is present. Source: `bible_module.books_all`.
- BIBLE-007: The library MUST use `books` when `books_all` is absent. Source: `bible_module.books_all`.
- BIBLE-008: The library MUST read introductions when that table is present. Source: `bible_module.introductions`.
- BIBLE-009: The library MUST read stories when that table is present. Source: `bible_module.stories`.
- BIBLE-010: The library MUST read Bible morphology tables when those tables are present. Source: `bible_module.morphology_indications`.
- BIBLE-011: The library MUST parse verse markup. Source: `bible_module.verses.embedded_tags`.
- BIBLE-012: The library MUST expose footnote markers from verse text. Source: `bible_module.verses.embedded_tags`.
- BIBLE-013: A writer MUST write a Bible module that MyBible can open. Source: `bible_module`.
- BIBLE-014: The library MUST validate a Bible module. Source: `bible_module`.

## 5. Dictionary requirements

- DICT-001: The library MUST recognize a dictionary module. Source: `general.module_types`.
- DICT-002: The library MUST read dictionary metadata. Source: `dictionary_module.info`.
- DICT-003: The library MUST retrieve a topic article. Source: `dictionary_module.dictionary`.
- DICT-004: The library MUST read optional Strong's lexicon fields. Source: `dictionary_module.dictionary`.
- DICT-005: The library MUST read `WORDS` when that table is present. Source: `dictionary_module.words`.
- DICT-006: The library MUST read morphology, cognate, and synonym tables when those tables are present. Source: `dictionary_module`.
- DICT-007: The library MUST read precomputed lookup tables when those tables are present. Source: `dictionary_module.lookup_topics`.
- DICT-008: The library MUST compute NF0, NF1, and NF2. Source: `dictionary_module.dictionary_lookup.normalized_word_forms`.
- DICT-009: The library MUST perform dictionary lookup as the format describes. Source: `dictionary_module.dictionary_lookup`.
- DICT-010: A writer MUST write a dictionary module that MyBible can open. Source: `dictionary_module`.
- DICT-011: The library MUST validate a dictionary module. Source: `dictionary_module`.

## 6. Subheadings requirements

- SUBH-001: The library MUST recognize a subheadings module. Source: `general.module_types`.
- SUBH-002: The library MUST read subheadings metadata. Source: `subheadings_module.info`.
- SUBH-003: The library MUST retrieve subheadings for a verse. Source: `subheadings_module.subheadings`.
- SUBH-004: The library MUST parse `<x>` cross references in subheading text. Source: `subheadings_module.subheadings`.
- SUBH-005: A writer MUST write a subheadings module that MyBible can open. Source: `subheadings_module`.
- SUBH-006: The library MUST validate a subheadings module. Source: `subheadings_module`.

## 7. Cross references requirements

- XREF-001: The library MUST recognize a cross references module. Source: `general.module_types`.
- XREF-002: The library MUST read cross references metadata. Source: `cross_references_module.info`.
- XREF-003: The library MUST retrieve cross references for a verse. Source: `cross_references_module.cross_references`.
- XREF-004: The library MUST apply reverse processing when `requires_reverse_processing` is true. Source: `cross_references_module.info.requires_reverse_processing`.
- XREF-005: A writer MUST write a cross references module that MyBible can open. Source: `cross_references_module`.
- XREF-006: The library MUST validate a cross references module. Source: `cross_references_module`.

## 8. Commentaries requirements

- COMM-001: The library MUST recognize a commentaries module. Source: `general.module_types`.
- COMM-002: The library MUST read commentaries metadata. Source: `commentaries_module.info`.
- COMM-003: The library MUST retrieve commentary articles for a Bible place. Source: `commentaries_module.commentaries`.
- COMM-004: The library MUST match footnote markers when `is_footnotes` is true. Source: `commentaries_module.info.is_footnotes`.
- COMM-005: The library MUST read the optional commentaries `books` table. Source: `commentaries_module.books`.
- COMM-006: A writer MUST write a commentaries module that MyBible can open. Source: `commentaries_module`.
- COMM-007: The library MUST validate a commentaries module. Source: `commentaries_module`.

## 9. Reading plan requirements

- PLAN-001: The library MUST recognize a reading plan module. Source: `general.module_types`.
- PLAN-002: The library MUST read reading plan metadata. Source: `reading_plan_module.info`.
- PLAN-003: The library MUST retrieve the items for a plan day. Source: `reading_plan_module.reading_plan`.
- PLAN-004: A writer MUST write a reading plan module that MyBible can open. Source: `reading_plan_module`.
- PLAN-005: The library MUST validate a reading plan module. Source: `reading_plan_module`.

## 10. Devotions requirements

- DEVO-001: The library MUST recognize a devotions module. Source: `general.module_types`.
- DEVO-002: The library MUST read devotions metadata. Source: `devotions_module.info`.
- DEVO-003: The library MUST retrieve the devotion article for a day. Source: `devotions_module.devotions`.
- DEVO-004: A writer MUST write a devotions module that MyBible can open. Source: `devotions_module`.
- DEVO-005: The library MUST validate a devotions module. Source: `devotions_module`.

## 11. Bundle requirements

- BUNDLE-001: The library MUST recognize a bundle file. Source: `general.zipped_module_files`.
- BUNDLE-002: The library MUST list the files in a bundle. Source: `general.zipped_module_files.from_4_8_0`.
- BUNDLE-003: The library MUST read UTF-8 file names in a bundle. Source: `general.zipped_module_files.from_4_8_0`.
- BUNDLE-004: A writer MUST write a bundle ZIP that MyBible can open. Source: `general.zipped_module_files`.
- BUNDLE-005: The library MUST validate a bundle file. Source: `general.zipped_module_files`.

## 12. Lookup index requirements

- LOOKUP-001: The library MUST read generated lookup tables when a caller supplies a lookup database. Source: `dictionary_module.lookup_tables_and_views`.
- LOOKUP-002: The library MAY generate a lookup database from dictionary modules. Source: `dictionary_module.lookup_data_generation`.
- LOOKUP-003: A generated lookup database MUST follow the lookup table definitions. Source: `dictionary_module.lookup_tables_and_views`.

## 13. Non-functional requirements

- NFR-001: The library MUST keep a read of a module free of writes to that module.
- NFR-002: The library MUST fail closed on an invalid module path.
- NFR-003: The library MUST keep requirement text independent of the current TypeScript API.
- NFR-004: Tests MUST NOT read the gitignored `sources/` directory.
- NFR-005: Complete support for a capability MUST include implementation, tests, format verification, and known limitations.
