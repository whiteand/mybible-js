# Bundle module

Source: YAML keys `general.module_types`, `general.zipped_module_files`.

## 1. Overview

A bundle is a ZIP file.

A bundle can contain modules, fonts, themes, bookmarks, and notes.

A bundle is not a SQLite database.

## 2. Identification

A bundle file name uses the `.bundle.zip` suffix from MyBible 4.8.0.

Example: `Aramaic.bundle.zip`.

Older ZIP files use `<abbreviation><.suffix>.zip`.

## 3. File structure

From MyBible 4.8.0, the ZIP contains a data-directory tree.

Example contents:

- `PeshNT-en.SQLite3`
- `PST.SQLite3`
- `Aramaic.dictionary.SQLite3`
- `Aramaic-en.dictionary.SQLite3`
- `user\bookmarks\places_in_aramaic.mbb.json`
- `user\fonts\Aramaic.ttf`
- `user\notes\Overviews\Aramaic Bible translations overview.txt`
- `user\themes\Aramaic large.theme.json`
- `user\themes\Aramaic light.theme.json`

Before MyBible 4.8.0, files inside a ZIP used `.SQLite3` and suffix names.

File names inside a ZIP MUST use UTF-8.

## 4. Data model

A bundle is a collection of files.

Each SQLite file in the bundle is a module of the type in its file name.

## 5. Parsing rules

Identify the bundle from the file name.

List the ZIP entries.

Identify each contained module from its file name.

Read UTF-8 entry names.

## 6. Serialization rules

A writer MUST write UTF-8 entry names.

A writer SHOULD keep the MyBible 4.8.0 directory layout.

A writer MUST preserve unknown files in the bundle.

## 7. Validation rules

- The file is a ZIP archive.
- Entry names are UTF-8.
- Each SQLite entry has a known module suffix or no suffix.

## 8. API requirements

The library MUST provide these operations:

- Identify a bundle
- List bundle files
- Open a contained module
- Create a bundle
- Validate a bundle

## 9. Edge cases

- Some ZIP tools do not write UTF-8 names.
- An older ZIP can use the pre-4.8.0 inner names.
- The format says ZIP details are mainly for the MyBible team.

## 10. Test cases

| ID        | Input                        | Expected behavior    | Requirements |
| --------- | ---------------------------- | -------------------- | ------------ |
| BUNDLE-T1 | `Aramaic.bundle.zip`         | Identify as bundle   | BUNDLE-001   |
| BUNDLE-T2 | Bundle with two modules      | List both modules    | BUNDLE-002   |
| BUNDLE-T3 | National characters in names | Read the UTF-8 names | BUNDLE-003   |
