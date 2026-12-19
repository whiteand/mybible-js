# MyBible Library — Specification and Documentation Strategy

## 1. Purpose

The goal is to create a comprehensive technical specification that will serve as the foundation and development roadmap for a library providing full support for MyBible modules.

The specification should describe:

- All supported MyBible module types.
- The structure and characteristics of each module format.
- Functional requirements for reading, writing, parsing, and validating modules.
- The library's architecture and public API.
- Implementation priorities and dependencies.
- Testing and compatibility requirements.
- The progress towards complete MyBible format support.

The documentation should not merely describe the library's implementation. It should define what complete support means and provide a structured path towards achieving it.

## 2. Documentation Philosophy

The recommended approach is Documentation as Code.

Documentation should:

- Live in the same Git repository as the library.
- Be written primarily in Markdown.
- Be version-controlled alongside source code.
- Be reviewed through Git commits and pull requests.
- Remain independent of implementation details where appropriate.
- Be structured so individual documents can evolve independently.

The documentation should combine three established software engineering practices:

1. Software Requirements Specification (SRS).
2. Technical Design Specification.
3. Software Development Roadmap.

These practices address different questions:

| Document type              | Main question                        |
| -------------------------- | ------------------------------------ |
| Requirements specification | What must the library support?       |
| Technical specification    | How should the library support it?   |
| Development roadmap        | What should be implemented and when? |

Keeping these concerns separate makes the documentation easier to maintain as the project evolves.

## 3. Proposed Documentation Structure

The documentation should be organized into the following structure:

```text
spec/
├── README.md
├── index.md
├── requirements.md
├── format-overview.md
├── architecture.md
├── roadmap.md
├── testing.md
├── capabilities.md
├── ambiguities.md
│
├── shared/
│   ├── info-table.md
│   ├── html-content.md
│   ├── verse-markup.md
│   ├── book-numbers.md
│   └── dictionary-lookup.md
│
├── modules/
│   ├── bible.md
│   ├── dictionary.md
│   ├── subheadings.md
│   ├── cross-references.md
│   ├── commentaries.md
│   ├── reading-plan.md
│   ├── devotions.md
│   └── bundle.md
│
└── decisions/
    ├── 0001-spec-location.md
    ├── 0002-format-first.md
    ├── 0003-read-write-scope.md
    └── 0004-lookup-index-scope.md
```

### 3.1 index.md

The entry point for the documentation. [README.md](README.md) remains the strategy document.

It should contain:

- Project overview.
- Documentation purpose.
- Navigation to other documents.
- Terminology and conventions.
- Links to the original MyBible format specification.
- Current project status.

### 3.2 requirements.md — Requirements Specification

Defines the functional and non-functional requirements of the library.

It should answer:

- Which module types must be supported?
- Which operations must be available?
- What does full compatibility mean?
- What are the performance and reliability expectations?
- What limitations are acceptable?

Requirements should be expressed independently of the implementation.

For example:

> The library MUST provide access to individual Bible verses.

This requirement should remain valid regardless of the internal architecture.

### 3.3 format-overview.md — MyBible Format Overview

Describes the MyBible format as a whole.

It should cover:

- Module identification.
- Module types.
- File extensions.
- SQLite database conventions.
- Common metadata.
- Shared structures.
- Relationships between different module types.
- Format variations and compatibility considerations.

This document provides a common foundation for individual module specifications.

### 3.4 modules/ — Individual Module Specifications

Each module type should have its own technical specification.

For example:

- Bible.
- Commentary.
- Dictionary.
- Book.
- Map.
- Audio Bible.
- Other supported module types.

These documents should describe the original format in sufficient detail to implement complete support.

A consistent template should be used across all module specifications.

### 3.5 architecture.md — Library Architecture

Describes the internal organization of the library.

It should cover:

- Core abstractions.
- Module interfaces.
- Specialized module implementations.
- Database access.
- Data models.
- Public API.
- Error handling.
- Resource management.
- Serialization and parsing architecture.

Architecture decisions should be informed by the format requirements, not the other way around.

### 3.6 roadmap.md — Development Roadmap

Describes the implementation sequence.

It should contain:

- Development phases.
- Features and requirements assigned to each phase.
- Dependencies between features.
- Implementation priorities.
- Completion criteria.
- Current implementation status.

The roadmap should reference requirement IDs rather than duplicate their descriptions.

### 3.7 testing.md — Testing Strategy

Defines how correctness and compatibility will be verified.

It should cover:

- Unit tests.
- Integration tests.
- Format conformance tests.
- Real-world module fixtures.
- Edge cases.
- Malformed files.
- Round-trip serialization tests.
- Compatibility testing.

Whenever possible, requirements should have corresponding automated tests.

### 3.8 decisions/ — Architecture Decision Records

Contains records of significant architectural decisions.

Each decision should explain:

- The context and problem.
- The considered alternatives.
- The chosen solution.
- The reasoning behind the decision.
- The consequences.

This makes architectural decisions understandable even when the original implementation context is no longer available.

---

## 4. Module Specification Template

Individual module specifications are the most important part of the documentation.

Each module should have a consistent structure.

For example, `modules/bible.md`:

### 4.1 Overview

Describe the module's purpose and its role in the MyBible ecosystem.

### 4.2 Identification

Describe how the library can recognize this module type.

Include:

- File extensions.
- Database characteristics.
- Required metadata.
- Identification rules.
- Potential ambiguities.

### 4.3 File Structure

Describe the physical structure of the module.

For SQLite-based modules, document:

- Tables.
- Columns.
- Data types.
- Primary keys.
- Foreign keys.
- Indexes.
- Constraints.
- Relationships.

Include SQL examples where useful.

### 4.4 Data Model

Describe the logical entities represented by the module.

Explain:

- Entities and their attributes.
- Relationships.
- Optional properties.
- Required properties.
- Ordering semantics.
- Special values.

### 4.5 Parsing Rules

Define how the library should interpret the data.

Include:

- Field interpretation.
- Encoding.
- Text formatting.
- Special markers.
- References.
- Optional fields.
- Missing values.
- Compatibility variations.

### 4.6 Serialization Rules

Define how the library should create or modify modules.

Include:

- Required database structures.
- Data encoding.
- Metadata requirements.
- Ordering.
- Default values.
- Preservation of unsupported or unknown fields, where applicable.

### 4.7 Validation Rules

Define what constitutes a valid module.

Distinguish between:

- Structural validity.
- Semantic validity.
- Compatibility with known MyBible conventions.
- Recoverable inconsistencies.

### 4.8 API Requirements

Describe the operations the library must expose for this module type.

For example:

- Enumerate books.
- Retrieve chapters.
- Retrieve verses.
- Retrieve metadata.
- Search content.
- Access cross-references.

These are requirements for the public API, not necessarily its final method signatures.

### 4.9 Edge Cases

Document unusual but valid structures, optional data, malformed records, and compatibility issues.

### 4.10 Test Cases

Define representative test scenarios.

Each scenario should describe:

- Input.
- Expected behavior.
- Expected output.
- Relevant requirement IDs.

---

## 5. Requirements Identification and Prioritization

Every functional requirement should have a unique identifier.

Use a consistent naming convention:

```text
BIBLE-001
BIBLE-002
COMMENTARY-001
DICTIONARY-001
CORE-001
```

Examples:

```text
BIBLE-001:
The library MUST recognize Bible modules.

BIBLE-002:
The library MUST read Bible module metadata.

BIBLE-003:
The library MUST enumerate books.

BIBLE-004:
The library MUST retrieve individual verses.

BIBLE-005:
The library MUST preserve verse ordering.
```

### 5.1 Requirement Language

Use the terminology established by RFC 2119 and RFC 8174.

| Keyword    | Meaning                                          |
| ---------- | ------------------------------------------------ |
| MUST       | An absolute requirement.                         |
| MUST NOT   | An absolute prohibition.                         |
| SHOULD     | Recommended behavior, with justified exceptions. |
| SHOULD NOT | Discouraged behavior, with justified exceptions. |
| MAY        | Optional functionality.                          |

These keywords should be used consistently and preferably in uppercase.

### 5.2 Requirement Quality

Requirements should be:

- Specific.
- Unambiguous.
- Independently identifiable.
- Verifiable.
- Traceable to implementation and tests.

Avoid vague statements such as:

"The library should properly support Bible modules."

Prefer:

"The library MUST return Bible verses in their canonical database ordering."

The second statement can be implemented and tested.

---

## 6. Capability Matrix

A capability matrix should provide a high-level view of library completeness.

It should track capabilities independently for each module type.

Example:

| Module     | Identify | Read    | Write   | Validate |
| ---------- | -------- | ------- | ------- | -------- |
| Bible      | Planned  | Planned | Planned | Planned  |
| Commentary | Planned  | Planned | Planned | Planned  |
| Dictionary | Planned  | Planned | Planned | Planned  |
| Book       | Planned  | Planned | Planned | Planned  |
| Map        | Planned  | Planned | Planned | Planned  |

However, module-level status alone is insufficient.

Each module should also have a detailed capability breakdown.

Example:

| Bible capability        | Status      |
| ----------------------- | ----------- |
| Module identification   | Complete    |
| Metadata extraction     | Complete    |
| Book enumeration        | Complete    |
| Chapter enumeration     | Complete    |
| Verse retrieval         | Complete    |
| Footnotes               | In progress |
| Cross-references        | Not started |
| Formatting preservation | Not started |
| Module creation         | Not started |

Suggested status values:

- Not started.
- In progress.
- Implemented.
- Tested.
- Complete.
- Blocked.

A feature should not be considered complete merely because its basic implementation exists.

Completion should require:

1. Implementation.
2. Relevant tests.
3. Verification against the format specification.
4. Documentation of known limitations.

---

## 7. Separation of Requirements, Architecture and Implementation

These three concepts must remain separate.

Consider the following examples.

**Requirement:**

The library MUST provide access to individual Bible verses.

**Architecture decision:**

Bible modules will use a SQLite-backed repository abstraction.

**Implementation task:**

Implement the `get_verse()` method in the Bible repository.

They represent different levels of abstraction.

| Concept             | Describes                   | Expected stability |
| ------------------- | --------------------------- | ------------------ |
| Requirement         | What must be supported      | High               |
| Architecture        | How the system is organized | Medium             |
| Implementation task | What needs to be developed  | Low                |

Requirements should not change simply because an implementation approach changes.

Similarly, implementation tasks should not become permanent parts of the requirements specification.

This separation allows the project to evolve without constantly rewriting its documentation.

---

## 8. Architecture Decision Records

Use ADRs to document significant architectural decisions.

Example:

`decisions/0001-module-interface.md`

```markdown
# ADR-0001: Module Interface

## Status

Accepted

## Context

MyBible supports multiple module types.
Each module type has its own data structures
and capabilities.

The library needs a consistent way to discover,
open and interact with different module types.

## Decision

Introduce a common Module interface with
specialized implementations for individual
module types.

## Alternatives Considered

- A single universal module implementation.
- Independent implementations without a shared interface.
- A common interface with specialized implementations.

## Consequences

Positive:

- Consistent module discovery API.
- Shared lifecycle management.
- Specialized module functionality.
- Easier extension with new module types.

Negative:

- Additional abstraction complexity.
- Some module operations cannot be represented
  by the common interface.
```

ADRs should be created for decisions with meaningful architectural consequences.

They should not be used for every minor implementation detail.

---

## 9. Traceability

Traceability is essential for ensuring complete format support.

Every requirement should be connected to:

1. Its source in the MyBible format specification.
2. Its corresponding module specification.
3. Its architectural implementation.
4. Its implementation task.
5. Its automated test.

For example:

```text
Original MyBible specification
           |
           v
BIBLE-004: Verse retrieval requirement
           |
           v
modules/bible.md
           |
           v
architecture.md
           |
           v
Implementation task
           |
           v
tests/bible/verse-retrieval.rs
```

This creates a traceable relationship between the original format, library behavior and verification.

It also makes it possible to identify unsupported features systematically.

---

## 10. Recommended Documentation Formats and Tools

### Markdown

Use Markdown as the primary documentation format.

Reasons:

- Human-readable.
- Works naturally with Git.
- Easy to review in pull requests.
- Supported by virtually every development environment.
- Easy to convert into HTML or PDF.
- Suitable for both short and extensive technical documents.

### YAML

Use YAML for supplementary machine-readable metadata when necessary.

For example, a future capability registry could contain:

```yaml
module: bible
capabilities:
  - id: BIBLE-001
    name: Module identification
    status: complete
  - id: BIBLE-002
    name: Metadata extraction
    status: complete
  - id: BIBLE-003
    name: Verse retrieval
    status: in_progress
```

This could eventually support automated documentation generation or development dashboards.

However, avoid maintaining the same information independently in multiple places.

### Mermaid

Use Mermaid for architecture diagrams, relationships and data flows.

Example:

```mermaid
flowchart TD
    A[MyBible Module] --> B[Module Detection]
    B --> C[Module Factory]
    C --> D[Module Implementation]
    D --> E[Data Access Layer]
    E --> F[SQLite Database]
```

### Git

Keep documentation in the same repository as the library.

This allows:

- Version history.
- Change tracking.
- Pull request reviews.
- Documentation updates alongside implementation.
- Traceability between code and specification changes.

### PDF

PDF should be considered a secondary publishing format.

It is useful for distributing frozen versions of the specification, but Markdown should remain the source of truth.

---

## 11. Suggested Development Sequence

The documentation itself should be developed incrementally.

### Phase 1: Understand the Format

- Review the complete MyBible format specification.
- Identify every supported module type.
- Identify common structures and conventions.
- Identify format variations.
- Record ambiguities and unresolved questions.

Deliverables:

- `format-overview.md`
- Initial module inventory.

### Phase 2: Define Requirements

- Create functional requirements for every module.
- Define common library requirements.
- Define non-functional requirements.
- Assign unique requirement IDs.
- Establish mandatory and optional capabilities.

Deliverables:

- `requirements.md`
- Initial capability matrix.

### Phase 3: Specify Individual Modules

- Create a specification for every module type.
- Document physical file structures.
- Document logical data models.
- Define parsing and serialization rules.
- Define validation requirements.
- Identify edge cases.

Deliverables:

- Complete `modules/` documentation.

### Phase 4: Design Architecture

- Define common abstractions.
- Define module interfaces.
- Define specialized implementations.
- Define database access patterns.
- Define error handling.
- Define public API requirements.

Deliverables:

- `architecture.md`
- Initial architecture decision records.

### Phase 5: Define Testing Strategy

- Map requirements to test cases.
- Collect representative MyBible modules.
- Create test fixtures.
- Define conformance testing.
- Define completion criteria.

Deliverables:

- `testing.md`
- Test coverage matrix.

### Phase 6: Create Development Roadmap

- Identify dependencies.
- Prioritize foundational functionality.
- Group related requirements into implementation phases.
- Define milestones.
- Assign implementation status.

Deliverables:

- `roadmap.md`
- Updated capability matrix.

---

## 12. Definition of Complete Support

The project should explicitly define what it means to provide full MyBible module support.

A module type should be considered fully supported only when:

- The library can reliably identify the module.
- All relevant structures are understood and documented.
- Required metadata can be read.
- All required content can be accessed.
- Optional functionality is supported according to its requirements.
- Serialization is implemented if writing is part of the library's scope.
- Validation is implemented.
- Known format variations are handled.
- Relevant requirements have corresponding tests.
- Compatibility has been verified against representative real-world modules.

Importantly, reading and writing should be tracked separately.

A library that can read every module type but cannot create or modify them should not be described as providing complete read/write support.

The definition of completeness should be explicit rather than inferred from the existence of module implementations.

---

## 13. Final Recommendations

The recommended approach can be summarized as follows:

1. Use Documentation as Code.
2. Use Markdown as the primary format.
3. Keep documentation in the library's Git repository.
4. Separate requirements, format descriptions, architecture and roadmap.
5. Create an individual specification for every MyBible module type.
6. Assign unique IDs to requirements.
7. Maintain a capability matrix.
8. Use ADRs for significant architectural decisions.
9. Connect requirements to implementation and automated tests.
10. Define measurable criteria for complete module support.

The most important principle is:

**Organize the specification around the MyBible format and its capabilities, not around the current implementation of the library.**

First establish what the format contains and what complete support requires. Then design the library architecture and API to satisfy those requirements.

This ensures that implementation decisions do not accidentally limit format compatibility and that the documentation remains a reliable development roadmap throughout the project's lifetime.
