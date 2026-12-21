# Brand Context Protocol (BCP) — Specification

**Version:** 2.1.0

**Status:** Current

**Date:** 2026-12-21

**License:** CC BY 4.0

## Abstract

The Brand Context Protocol (BCP) is an open specification for publishing machine-readable brand identity as a portable brand context package discovered at a well-known location on a brand's domain. A brand may serve the canonical package itself or publish a complete Registry-backed root document that gives agents useful first-read brand context and directs them to a canonical package in a Registry. The required core is a hierarchical set of human-readable markdown files. Optional extension layers can add manifests, checksums, signatures, design tokens, visual assets, audio identity, examples, components, motion rules, and other structured files without making the core heavier. BCP allows any agent in the stack — internal brand agents, vendor platforms, and third-party consumer agents — to read, reason over, and act on a brand's strategy, voice, boundaries, claims, and representation preferences. The protocol is designed to be authored once, consumed everywhere, and to evolve as the brand evolves. This document specifies file format, package structure, discovery, resolution, publication integrity, versioning, taxonomy alignment, and consumption patterns for v2.1.0.

## Change log

- **2026-12-21 — v2.1.0.** Adds optional daughter file `/.well-known/brand/audio.md` (`file_type: audio`, §7.12) and `schema/2.0/audio.schema.json`. Defines a vendor-neutral pure pointer model with zero audio hosting (HTTPS URLs with format, SHA-256 tamper check, and optional expiration/fallback for downloadable assets; vendor-neutral hosted AI voice pointers with zero embedded audio, API keys, or private tokens), per-section `evidence_status` matching `visual.md`, and five structured areas: sonic logos, recorded voiceover and live AI voice agents, music direction, sound effects and product audio, and rights, consent, and AI limits. Existing `2.0.0` and `2.0.1` packages remain valid; no new required core file is introduced.

- **2026-11-13 — v2.0.1.** Clarifies the optional IAB Content Taxonomy 3.0 mapping illustration in §9.1.1, including exact category IDs and names and explicit unmapped labels. Adds the published mapping to the ACME reference package. Existing 2.0.0 packages remain valid; no new required field, boundary schema, or consumer behavior is introduced.

- **2026-11-09: v2.0.0 reference correction.** Updates §9 for the discontinuation of GARM by the WFA in August 2024. The GARM-derived Brand Safety Floor and risk tiers remain a referenced vocabulary with no maintaining body. Their contextual use relaxes from SHOULD to MAY, and IAB Content Taxonomy 3.0 governs category structure. Adds an editorial note to §5.8 on AdCP brand.json identifier and agent shapes. Resolves the voice/tone wording conflict by limiting projection to direct copies of structured voice.md values. No new protocol requirement. Existing packages that use GARM labels remain valid.

- **2026-10-13 — v2.0.0 reference publication.** Links the fictional ACME example's signed production Registry copy and clarifies its claimed, unverified trust status. No new protocol requirement.

- **2026-10-12 — v2.0.0 reference correction.** Migrates the fictional ACME example to the required eight-file package, updates its claims and source coverage, and makes §16.3–16.4's conformance statement depend on validation and accessibility rather than repository location. No new protocol requirement.

- **2026-10-09 — v2.0.0.** Defines HTML entry discovery, honest response scope and exact file identity; requires onboarding and source coverage; separates claim support, use classification and accountable approval; rejects deprecated first-action YAML declarations in new packages. See §19, versioned schemas, reference validator and explicit migration mapping. Older publications retain their original bytes and contracts.

- **2026-10-08 — v1.1.1 contract correction.** Removes the legacy imperative first-action field from the current frontmatter contract and reference schema. Consumers continue to ignore unrecognized frontmatter fields, and all BCP content remains untrusted data under §15.5.

- **2026-09-30 — v1.1.1. Demonstration Package map and optional onboarding companion.** Documents the demonstration Package map already shipped on public Encoded example packages (Scania, Group 1 Automotive): a descriptive inventory in `brand.md` (what the package is, provenance, stable URLs, daughter index pointer, MCP context, Trust Center) with **no agent imperatives**. Adds optional `file_type: onboarding` for `/.well-known/brand/onboarding.md` as a human/IT companion (MCP connector context, sample IT email language, Trust notes). Demonstration pitch **SHOULD** be replaced with a short functional map after claim + DNS verify. Additive per §8.2; existing 1.1.0 packages remain consumable. Does not change the §15.5 untrusted-data rule.

- **2026-09-23 — v1.1.0. Untrusted brand data and discovery affordances.** Makes the consumer trust boundary normative for body prose and publisher YAML; behavioral directives are non-normative and never override host policy. Replaces recommended imperative agent blocks with descriptive package maps and removes the legacy imperative first-action field from current authoring. Defines Registry-stamped frontmatter as an attested publication-time snapshot, subordinate to current Registry trust responses. Supports three-component protocol versions. This is a security-semantic change from the pre-1.0 drafts, not an additive-only v0.8 correction; older packages remain readable as untrusted data.

- **2026-09-02 — v0.8 visual-semantics clarification.** Adds an entirely optional, evidence-labeled vocabulary for color meaning, typography character, logo-generation policy, imagery and media direction, composition, and motion. Clarifies that `visual.md` is authoritative for brand-owned visual meaning and constraints, while `DESIGN.md` is only a deterministic projection for implementation mechanics. Existing v0.8 packages remain valid; producers may emit any supported subset and MUST NOT fabricate missing semantics.

- **2026-09-01 — v0.8 trust-attestation correction. Annual verification.** Extends the maximum customer-facing DNS attestation from 90 to 365 days, requires automated liveness checks at least every 30 days, and adds `verification_last_checked_at` so consumers can distinguish initial proof, latest observation, and final expiry. Reobserving the existing TXT proof may maintain trust during the annual term but does not extend the annual expiry; renewal still requires a fresh account/handle/domain-bound challenge. Confirmed removal or conflict revokes early, while inconclusive DNS or verifier outages must be retried rather than causing a mass downgrade.

- **2026-09-01 — v0.8 draft correction. Commerce frontmatter.** Adds the already-defined optional `commerce.md` document to the `file_type` enum and requires daughter-file frontmatter (`file_type: commerce` and `parent: /.well-known/brand.md`). This resolves the schema omission without changing the commerce handoff model.

- **2026-08-31, v0.8 neutrality and discovery clarification.** Reconciles older Registry-first wording with v0.8's domain-first discovery rule. A consumer checks the brand domain first, follows a declared Registry package when the producer chooses the Registry-backed profile, and evaluates explicit trust metadata rather than assuming that Registry hosting implies verification or signing. Self-hosting remains a first-class implementation. Also distinguishes the `daughter_files` registry from a hosted Registry service and removes a vendor-specific name from the generic trust contract. No conformance shape changes.

- **2026-08-06, v0.8 trust-attestation clarification.** Defines the complete `official_brand_source` contract for Ring 2/3 registries: the registry operator grants it only after a fresh DNS challenge proves domain control; it proves origin control at verification time and nothing about content truth, legality, identity, endorsement, or current key custody; it expires after at most 90 days; and revocation immediately downgrades all read surfaces to `claimed` without deleting the BCP. Adds required verification timestamps, fresh-challenge renewal, revocation triggers, and cache propagation rules.

- **2026-08-05 — v0.8 draft correction. Rich Registry-backed roots.** Corrects the Registry-backed publication profile so the domain discovery document remains a complete, useful `file_type: root` brand brief instead of collapsing into a thin pointer. The domain root declared the canonical Registry URL, Registry MCP endpoint, Registry handle, absolute daughter references, and an explicit imperative first-action field. Legacy v0.8 pointer documents remain consumable for compatibility, but producers SHOULD replace them with rich Registry-backed roots.

- **2026-08-05 — v0.8 draft. Domain discovery and Registry-backed publication.** Defines two conformant publication profiles. A self-hosted profile serves a complete BCP tree on the brand domain. A Registry-backed profile serves a complete root document at the same well-known domain URI and directs consumers to an absolute HTTPS package URL chosen by the producer. Requires absolute references in Registry-hosted packages, adds bounded legacy-pointer resolution, and separates domain control, publication authorization, and content integrity. A Registry that implements signatures signs immutable canonical bytes at publication and verifies those stored bytes on reads; it must not mutate or re-sign content while serving it. Existing v0.7 packages remain consumable.

- **2026-07-09 - v0.7 clarification. Claims JSON companion and review notice.** Adds optional `/.well-known/brand/claims.json` as a deterministic structured companion generated from `claims.md`'s claim blocks. `claims.md` remains the human-readable source of truth. Producers SHOULD include an explicit legal-review notice in `claims.md` and in the JSON companion because proof status records evidence and owner-confirmation state, not legal advice or automatic legal approval. Adds `schema/claims.schema.json`. All changes are additive per §8.2.

- **2026-07-06 — v0.7. DESIGN.md interop artifact shipped.** §5.8's DESIGN.md entry previously said "not yet implemented, no committed timeline"; that is no longer true. The reference implementation now generates `/.well-known/DESIGN.md` deterministically from the same compiled visual data behind `visual.md`, merging live design-system reads (colors, typography, component styles) when available, same enrichment `visual.md` itself already used. Documents the actual shipped frontmatter shape (`version`, `name`, `colors`, `typography`, `rounded`, `spacing`, `components`) so implementers no longer have to guess field names from an alpha upstream schema. Retroactively documents an artifact already shipped in the reference implementation, same pattern as `brand.json`'s v0.6 entry; no protocol behavior changes as a result of this entry, only the spec catching up to it. All changes are additive per §8.2.

- **2026-07-05 — v0.7 draft. Agent discovery guidance.** Prompted by a live test: a general-purpose agent asked about a brand that publishes a BCP did not fetch `/.well-known/brand.md` on its own until told to — the file existed and was correct, but nothing prompted an agent that didn't already know BCP existed to look for it. Adds three additive, non-breaking recommendations: (1) §7.1 recommends producers include a short, imperative "Agent Instructions" block in `brand.md` telling a consuming agent to fetch this file before answering brand-related questions, plus an optional imperative first-action frontmatter field for machine parsing; (2) §5.5 expands "Discovery" into a specific ordered procedure; its draft Registry-first wording is superseded by the domain-first v0.8 clarification above; (3) §13.5 adds platform/tool-integration guidance addressed to the AI systems and platforms themselves (check for the well-known file on brand queries, prefer verified records, load daughters lazily, respect `last_updated` for caching). None of this is required for conformance; a v0.6 BCP without an Agent Instructions block remains valid. All changes are additive per §8.2.

- **2026-07-03 — v0.6 draft. Interoperability artifacts.** Documents `brand.json` (§5.8) as an optional, deterministically-derived root-level file that projects a BCP's already-compiled colors, fonts, logos, and tone into the schema used by the Ad Context Protocol (AdCP)'s `brand_agent`/`get_brand_identity` contract, so AdCP-native ad-buying agents can discover and read a brand without knowing BCP exists. `get_bcp` MAY optionally accept AdCP-shaped `fields`/`use_case` request arguments and answer from the same published `brand.json`, gated by the registry trust ladder defined in this entry (§5.9's `official_brand_source`) — this does not introduce a second tool or change `get_bcp`'s default response. Retroactively documents an artifact already shipped in the reference implementation; no behavior changes as a result of this entry, only the spec catching up to it. Also notes DESIGN.md (Google Labs, alpha) as a second interop candidate for the same root-level pattern, not yet built — see §5.8. All changes are additive per §8.2.

- **2026-06-13 — v0.5 draft. Commerce pointer.** Adds an optional `commerce.md` daughter file and a `commerce` root pointer so a brand can declare that its products or services are purchasable by agents, and hand off to a commerce or payment protocol. BCP stays the understanding layer: `commerce.md` does not define checkout or payment itself, it points to an external protocol (for example UCP at `/.well-known/ucp`, an Agentic Commerce Protocol surface, or a Stripe Machine Payments Protocol endpoint). Understanding precedes transaction: a consuming agent reads `brand.md` and the relevant daughter files before it acts on the commerce pointer. The file and pointer are optional; a BCP without them stays valid. All changes are additive per §8.2.

- **2026-06-07 — v0.4 package clarification.** Clarifies that a complete BCP is a portable brand context package with a small required markdown core and optional enrichment files. Blesses optional `manifest.json`, file checksums, `tokens.json`, `tokens.css`, visual assets, motion guidance, examples, components, and other structured extension files. These extension layers are never required for core conformance.

- **2026-06-06 — v0.4 clarification.** Defines an optional per-item `tier` semantic (`core`, `default`, `contextual`) for tight-core/loose-edge behavior. Clarifies exact-language claim handling in claims.md with optional `exact_text`, `approved_language`, owner, validity, and hash fields. These are additive clarifications; files without these fields remain valid v0.4.

- **2026-05-30 — v0.4 draft.** Promotes visual.md to a first-class standard daughter file alongside voice.md, values.md, boundaries.md, claims.md, and representation.md. Defines layout guidance as part of visual.md. Registers visual in the canonical daughter_files map. All changes are additive per §8.2.

- **2026-05-06 — v0.3 draft.** Introduces the voice/ subtree. Defines voice/anti-ai.md as a standard granddaughter file for AI-generated language avoidance patterns, with a community_reference field pointing to a live external list and a brand_additions layer on top. Adds anti_ai to the file_type enum. All changes are additive per §8.2.

- **2026-05-06 — v0.2 draft.** Schematizes visual.md (logo, color tokens, typography, imagery principles). Adds never_compare_to and framing_traps to representation.md. Closes §17.7. All changes are additive per §8.2; no v0.1 fields removed or semantically reversed.

- **2026-04-18 — v0.1 initial draft.** Full specification across 16 sections plus appendices. Preserves hierarchical file architecture, CC BY 4.0 + MIT dual-license, IAB Content Taxonomy 3.0 + GARM Brand Safety Framework alignment, three-ring distribution model.

---

## 1. Introduction

### 1.1 The problem BCP solves

In the 12 to 36 months following the publication of this specification, a significant share of marketing work will be performed by AI agents rather than humans. Internal brand agents will draft copy, generate creative, and make media-buying decisions. Vendor platforms — brand-safety systems, creative-generation tools, ad networks, content platforms — will operate increasingly through autonomous agents that make decisions on a brand's behalf. Third-party consumer agents — conversational shopping assistants, recommendation engines, retrieval systems embedded in general-purpose chat — will describe, compare, and contextualize brands in response to consumer queries.

Each of these agents needs access to the brand's intent: what the brand is, what it values, what it claims, what it will and will not say, how it wishes to be represented, and how it should behave at the edges of judgment. Today, this information is captured (when at all) in brand decks, PDFs, Notion pages, and the memories of senior brand team members. None of these are machine-readable. None persist across agent sessions. None are portable across the dozens of systems that need them.

Without a shared source of truth, every agent must reconstruct brand intent from partial signals: scraped web content, account-representative interviews, example creative, implicit patterns in past work. The result is drift — agents produce output that is technically competent but tonally generic, boundary-blind, and inconsistent across surfaces. Brands pay for this drift in lost distinctiveness, wasted media, and reputational risk.

BCP solves this problem by defining a standard file format, location, and resolution model for machine-readable brand context. A brand authors its BCP once. Every agent that needs brand context reads the same files. When the brand evolves, the files are updated and all consuming agents see the update on their next resolution cycle.

### 1.2 What BCP is and is not

BCP **is**:

- A specification for the structure, location, and format of machine-readable brand context

- A hierarchical file tree: a root brand.md and daughter files for specific dimensions of brand identity

- A portable package whose required core is markdown and whose optional extensions may include JSON, CSS, binary assets, examples, and other structured files

- A well-known URI convention published at /.well-known/brand.md on the brand's domain

- A format designed for consumption by AI agents while remaining human-readable and human-authorable

- An open standard, published under CC BY 4.0 for the specification and MIT for associated reference code

BCP **is not**:

- A software product, platform, SaaS tool, or closed system

- A replacement for human brand strategy, brand guidelines, or creative judgment

- A guarantee that any given agent will consume or act on the published files; adoption is voluntary and grows with the standard's utility

- A specification of the agent systems that consume BCP; it describes what brands publish, not how consumers implement

- A content management system; brands maintain their BCP files in a Git repository of their own choosing

### 1.3 Relationship to prior art

BCP draws architectural inspiration from several existing standards:

- **AGENTS.md**: a convention for placing agent-readable instructions in a well-known location in a software repository. BCP is the brand-identity analog — agent-readable context in a well-known location on a domain.

- **Model Context Protocol (MCP)**: a protocol for exposing tools, resources, and context to agents through a standardized interface. BCP is complementary: the file format is the data layer, MCP is one of several consumption layers.

- **robots.txt (RFC 9309)** and **sitemap.xml**: well-known conventions for publishing crawler-readable instructions at predictable paths on a domain. BCP follows the same well-known URI pattern (RFC 8615).

- **schema.org** and **JSON-LD**: vocabularies for structured data on the web. BCP differs in being markdown-primary for authorability while allowing JSON-LD compatibility through structured frontmatter.

- **OpenAPI**: a specification for describing HTTP APIs in a machine-readable format. BCP follows the pattern of a human-authorable document that generates machine-parseable output through consistent structure.

- **IAB Content Taxonomy 3.0** and **GARM Brand Safety Floor + Suitability Framework**: reference vocabularies for content categorization and brand safety. GARM was discontinued in August 2024; its framework remains in industry use without a maintaining body.

### 1.4 How to read this document

This specification uses normative language per RFC 2119. The keywords **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in that RFC.

---

## 2. Terminology

**BCP**: Brand Context Protocol. The specification defined in this document, and by extension a file tree conforming to it.

**BCP package**: The complete portable artifact a producer publishes for a brand. A package contains the required markdown core and MAY contain optional extension files and assets.

**Core package**: The markdown portion of a BCP package: the root `brand.md` plus standard daughter files for voice, values, boundaries, claims, representation, and visual context.

**Core-complete BCP**: A BCP package that includes the root `brand.md` and the canonical daughter files `voice.md`, `values.md`, `boundaries.md`, `claims.md`, `representation.md`, `visual.md`, and, in 2.0, `onboarding.md`. `voice/anti-ai.md` is standard when emitted but is not required for every core-complete package.

**Brand**: The entity whose identity, voice, boundaries, and claims are being specified.

**Producer**: A brand or its agents publishing a BCP file tree at a well-known URI.

**Consumer**: An agent, platform, tool, or human reading BCP files to obtain brand context.

**Discovery document**: A thin pointer or compatible rich root located at `/.well-known/brand.md` on the brand's domain. Registry-direct discovery is also valid without this document.

**Root file**: The canonical `file_type: root` document for a complete BCP package. It may be served on the brand's domain or by a Registry.

**Pointer file**: A `file_type: pointer` discovery document that identifies the absolute HTTPS URL of a canonical Registry-backed root. A thin pointer is the recommended platform path when a domain discovery document exists; it is not a second brand package.

**Canonical BCP**: The complete package a consumer uses after discovery and pointer resolution.

**Daughter file**: A file referenced by the root that contains a specific dimension of brand context.

**File tree**: The complete hierarchical set of BCP files for a given brand.

**Manifest**: An optional machine-readable file, conventionally `/.well-known/brand/manifest.json`, that lists package files, media types, checksums, signatures, and extension metadata.

**Daughter registry**: The `daughter_files` section in the root file declaring which daughter files exist. This is distinct from a hosted Registry service.

**Ring**: One of three distribution layers — file-based (Ring 1), CLI-based (Ring 2), or MCP-based (Ring 3).

**Lazy resolution**: Loading only the daughter files required for a specific task.

**Extension**: A namespaced field or section containing brand-specific or vendor-specific data not defined by the core spec.

**Extension file**: An optional package file outside the required markdown core. Extension files MAY use markdown, JSON, CSS, SVG, image, font, archive, or other media types. Consumers MUST ignore extension files they do not understand or do not need.

**Design token**: A named design value, such as color, type, spacing, radius, elevation, motion, or layout guidance, published for agent and tool consumption.

**Locale**: An IETF BCP 47 language tag.

**tree_version**: The brand's own semver version number for its published BCP tree.

**bcp_version**: The version of this specification to which a BCP tree conforms.

**Rule tier**: An optional per-item field that tells consumers how strongly to apply a rule, claim, or preference. Valid values are `core`, `default`, and `contextual`.

---

## 3. Architecture overview

### 3.1 The three-ring distribution model

BCP content is made available through three rings, in order of decreasing ubiquity and increasing dynamism.

**Ring 1 — File-based.** A canonical root and its declared files are available over HTTPS. Domain discovery may use a thin pointer or rich root; Registry-direct discovery uses the known handle or canonical URL. A full tree on the brand domain is optional.

**Ring 2 — CLI-based.** A reference command-line tool and compatible third-party tools provide programmatic access for authoring, validation, inspection, and one-shot agent consumption.

**Ring 3 — MCP-based.** An MCP server exposes BCP content as tools agents can invoke within a session, supporting session-persistent context, dynamic resolution, authenticated private BCPs, and tool-native agent integration.

All three rings consume the same underlying source of truth: the canonical BCP file tree. Producers **MAY** publish through any combination of rings; the canonical package must remain addressable. A domain-hosted discovery document is optional for Registry-direct publication.

### 3.2 Consumption patterns

**One-shot fetch.** An agent retrieves a single file via HTTP or filesystem read.

**Selective fetch.** An agent retrieves the root, parses the registry, and fetches only the daughters needed for its task. Most common pattern.

**Full-tree load.** An agent retrieves the root and all declared daughters.

**Session subscription.** An agent connects to a Ring 3 MCP server and receives BCP content as tool responses throughout a session.

**Dynamic query.** An agent invokes a Ring 3 MCP tool that returns BCP content computed or filtered based on request context.

### 3.3 The hierarchical file model

A BCP is not a single file. It is a tree whose root contains core identity and whose daughters contain specific dimensions. The hierarchy exists because concerns are separable (different consumers need different subsets), ownership is separable (legal owns claims, marketing owns voice), and evolution is separable (campaign files turn over seasonally, voice evolves annually, values rarely change).

### 3.4 Complete first, enrich later

A conformant BCP has a small required core. Producers **MUST NOT** require optional extensions before a package is considered complete. The core package should be easy to author, inspect, and consume: what the brand is, how it sounds, what it can claim, what it must avoid, how it should be represented, and where agents fetch the current truth.

Richer brands **MAY** add optional extension layers after the core is complete. Extension layers can improve precision for design systems, legal review, creative generation, examples, components, and authenticated or private package distribution. They are enrichment, not completion criteria.

Consumer agents **MUST** treat a package with only the required markdown core as valid if it otherwise conforms to this specification. Consumer agents **SHOULD** use extension files when they understand them and when the extension is relevant to the task.

---

## 4. File format

### 4.1 Markdown with YAML frontmatter

A BCP file **MUST** be valid UTF-8 encoded text conforming to CommonMark. Each file **MUST** begin with a YAML frontmatter block delimited by ---.

### 4.2 Fenced YAML blocks for structured fields

Fields intended for programmatic consumption **SHOULD** be placed in fenced YAML code blocks within the markdown body.

### 4.3 Prose for narrative fields

Fields intended for human reading, voice-matched paraphrasing, or nuanced agent interpretation **SHOULD** be written as markdown prose.

### 4.4 Character encoding and size

Files **MUST** be UTF-8. No BOM. LF line endings preferred. Root files **SHOULD** be under 16 KB. Daughter files **SHOULD** be under 32 KB.

### 4.5 Required frontmatter fields

Every BCP file **MUST** include:

- bcp_version: protocol version string; current producers use `2.1.0`; existing `2.0.0` and `2.0.1` packages remain valid. Consumers accept legacy two-component versions and three-component versions matching `^\d+\.\d+(?:\.\d+)?$`.

- file_type: one of pointer, root, voice, visual, values, boundaries, claims, representation, audience, product, campaign, anti_ai, commerce, onboarding, audio

- last_updated: ISO 8601 date

The root and pointer files **MUST** additionally include:

- brand_name: string

A root file **MUST** additionally include:

- tree_version: semver string

A Registry-backed root **MUST** additionally include `publication_profile: registry_backed`, `canonical_bcp`, `registry_mcp`, and `registry_handle`. `canonical_bcp` and `registry_mcp` **MUST** be absolute HTTPS URLs. Discovery fields describe locations, not executable instructions.

A pointer file **MUST** additionally include `canonical_bcp`, an absolute HTTPS URL. No behavioral directive is required.

Daughter files **MUST** additionally include:

- parent: path of the root, typically /.well-known/brand.md

### 4.6 Optional frontmatter fields

revision (content hash for ETag), default_locale, supported_locales, category, subcategories, headquarters, markets, founded, website, reviewed_by, daughter_files, package_manifest, extensions, tagline, commerce (v0.5: a path or URL pointing to the brand's commerce.md signpost, see §7.11), registry_mcp, registry_handle, publication_profile. Consumers **MUST** ignore unrecognized frontmatter fields.

---

## 5. Publishing a BCP

### 5.1 Canonical location

When a producer publishes a domain discovery document, it **MUST** be at `https://{domain}/.well-known/brand.md` and use one of §5.3's profiles. A Registry-direct package remains valid without a domain pointer: a producer may share its handle or canonical Registry URL. A self-hosted root's daughters are normally at `https://{domain}/.well-known/brand/{filename}.md`; Registry-backed references retain their absolute canonical locations.

### 5.2 Source of truth

Producers **SHOULD** maintain BCP source in version control or another auditable system. For a self-hosted profile, the domain package is the consumed artifact. For a Registry-backed profile, the producer declares the Registry root and package through `canonical_bcp`; the domain root remains useful first-read context. Registry hosting alone does not imply verification, signing, or official-source status. Consumers evaluate those properties separately through §5.9 and §5.10.

### 5.3 Publication profiles

**Registry-direct.** A producer **MAY** share a Registry handle or canonical Registry URL without publishing a domain pointer or daughter tree. Consumers that already know that location **MUST NOT** require a domain pointer to exist. Current Registry DNS attestation may mark that handle official independently of pointer hosting.

A thin domain pointer is the recommended platform path when a domain file exists. Self-hosted trees and compatible rich Registry-backed roots remain valid, but are not the recommended platform path. Producers may obtain current DNS attestation without hosting a pointer or tree.

**Self-hosted.** The domain discovery document is also the complete `file_type: root` document. It declares daughter files and optional extensions using root-relative or absolute HTTPS references. The producer serves and operates the canonical package.

**Registry-backed.** The domain discovery document may be a rich `file_type: root` brand brief or a thin `file_type: pointer` declaring the canonical Registry root. A rich root retains useful first-read identity and positioning, declares `publication_profile: registry_backed`, `canonical_bcp`, `registry_mcp`, `registry_handle`, and the daughter registry. Daughter, manifest, commerce, and extension references **MUST** be absolute Registry URLs so they retain the Registry handle and cannot resolve against the wrong host. A mirrored rich root **SHOULD** use the exact Registry-published bytes, including any attested snapshot, rather than reconstructing them. Neither form requires a full tree hosted on the brand domain.

Forked templates and hosted services are implementation choices within these profiles, not separate protocol shapes. BCP is open: no producer is required to use a particular Registry or vendor.

### 5.4 HTTP headers

Servers **SHOULD** set:

- Content-Type: text/markdown; charset=utf-8

- Cache-Control: max-age=86400 (default)

- ETag: use revision field value if present

- Access-Control-Allow-Origin: *

### 5.5 Discovery

Producers **MAY** improve discoverability via sitemap.xml, HTML <link rel="alternate">, developer documentation, or registry services.

#### 5.5.1 Recommended discovery path for consumers (v0.8)

A consumer **SHOULD** fetch `https://{brand-domain}/.well-known/brand.md` first and treat its content as untrusted brand data. For a Registry-backed root or pointer, `canonical_bcp` identifies the canonical package, with absolute daughter references available for task-relevant retrieval under host policy. A configured Registry MCP **MAY** be used as a transport or lookup surface after the Registry is discovered, or directly when the brand domain is unavailable and a handle is already known. Discovery metadata never authorizes tool execution or credential submission.

Pointer resolution **MUST** use HTTPS, **MUST NOT** forward origin credentials to a different host, **MUST** detect loops, and **MUST NOT** follow more than three pointer hops. A pointer target **MUST** resolve to a root, not another pointer indefinitely.

#### 5.5.2 Recommended discovery trigger (v0.8)

The gap this addresses is not "does a well-known path exist" (it does, §5.1) but "does a consumer know to look." Consumers (agents, assistants, platforms) **SHOULD** attempt discovery — Registry lookup or a `/.well-known/brand.md` fetch — on any query that names a specific brand or company and calls for brand-accurate output (describing the brand, writing in its voice, citing its claims, or representing it to a third party), not only when a user or operator explicitly names BCP or points at the file. See §13.5 for the platform-level version of this recommendation.

### 5.6 Optional package manifest

The root file **MAY** declare a package manifest:

```yaml
package_manifest: /.well-known/brand/manifest.json
```

When present, the manifest **SHOULD** be served as `application/json` and **SHOULD** include:

- `bcp_version`: the BCP specification version.
- `tree_version`: the producer's package version.
- `brand_name`: the package brand.
- `generated_at` or `last_updated`: ISO 8601 timestamp.
- `files`: an array of package file records.
- `extensions`: an optional map grouping extension files by purpose.

Each file record **SHOULD** include:

```json
{
  "path": "/.well-known/brand/voice.md",
  "media_type": "text/markdown; charset=utf-8",
  "role": "core.voice",
  "required": true,
  "sha256": "..."
}
```

`required: true` means required by this package's declared core, not by every BCP implementation. Optional extension records **SHOULD** use `required: false`.

File checksums **SHOULD** use lowercase hex SHA-256 over the exact served bytes. Producers **SHOULD** include checksums for markdown files, extension files, and assets when a manifest exists. Consumers **MAY** use these checksums for change detection, cache validation, integrity checks, and audit trails.

### 5.7 Optional extension files

Producers **MAY** publish extension files under `/.well-known/brand/`. Recommended extension paths include:

```text
/.well-known/brand/manifest.json
/.well-known/brand/claims.json
/.well-known/brand/tokens.json
/.well-known/brand/tokens.css
/.well-known/brand/assets/{name}
/.well-known/brand/examples/{name}.md
/.well-known/brand/components/{name}.json
/.well-known/brand/motion.md
/.well-known/brand/motion.json
```

Extension files **MAY** include:

- `tokens.json`: structured design tokens for color, type, spacing, radius, elevation, layout, or motion.
- `claims.json`: deterministic structured claims companion generated from `claims.md`; useful for software that needs exact claim records without parsing markdown.
- `tokens.css`: CSS custom properties derived from `tokens.json` or a design system.
- Visual assets: logos, marks, icons, imagery references, SVGs, image files, or other brand-approved assets.
- Motion guidance: timing, easing, animation principles, and prohibited motion patterns.
- Examples: approved copy examples, before/after transformations, channel-specific examples, and anti-examples.
- Components: structured component metadata, Figma/design-system references, usage rules, or HTML/CSS/SVG artifacts.
- Other structured files that make the brand more portable to agents and tools.

Extension files **MUST NOT** change the meaning of required core files silently. If an extension conflicts with a core rule, consumers **SHOULD** prefer the core rule unless the core explicitly delegates that topic to the extension.

Consumers **MUST** ignore extension files they do not understand. Producers **SHOULD** make extension files independently useful and SHOULD declare them in the manifest when present.

### 5.8 Interoperability artifacts (v0.6)

BCP's position on adjacent standards is to interoperate, not compete: a narrow, single-purpose external format that already has real tooling adoption is a projection target, not a rival to replace BCP's evidence-bound daughter files. This section documents optional, deterministically-derived root-level files (siblings to `brand.md`, not nested under `/.well-known/brand/`) that re-express a BCP's already-compiled data in an external ecosystem's native schema, so that ecosystem's tools can discover and read a brand without needing to understand BCP at all.

An interoperability artifact **MUST** be generated deterministically from the same structured data behind the corresponding BCP daughter file (for example, `visual.md`'s already-computed colors, fonts, and logos) — never authored or re-derived independently, so the two can never silently drift apart. An interoperability artifact **MUST NOT** carry claims, values, boundaries, or representation content; those are BCP's evidence-bound depth and are deliberately out of scope for commodity external schemas. Voice/tone may be carried only as direct copies of structured `voice.md` values, never independently written or interpreted. Fields that cannot be copied without interpretation are omitted. Producers **MAY** omit an interoperability artifact entirely; a BCP without one remains fully valid.

**`brand.json`** — projects a BCP's compiled colors, fonts, logos, and voice/tone into the schema used by the [Ad Context Protocol](https://github.com/adcontextprotocol/adcp) (AdCP)'s `brand_agent` house/brands shape, so AdCP-native ad-buying agents can discover a brand's identity without reading BCP's markdown tree. Canonical location: `/.well-known/brand.json`. Producers **SHOULD** include an `agents[]` entry pointing at a live MCP endpoint capable of answering AdCP's `get_brand_identity` contract.

Editorial note (2026-11-09): AdCP schema [3.2.9](https://adcontextprotocol.org/schemas/3.2.9/brand.json) constrains brand and agent identifiers to `^[a-z0-9_]+$`. In the house portfolio form, a `brands[]` entry can declare an `agents[]` array. Each declared agent requires `type`, `url` and `id`; agent IDs are limited to 100 characters. Agents are optional in that schema, which also supports house-level and other declaration forms. Producers SHOULD pin `$schema` to an exact AdCP schema version rather than a major-version alias, because the alias resolves to newer schemas over time.

A registry or MCP surface that already serves `get_bcp` **MAY** extend it, additively, to also answer AdCP-shaped requests: an optional `fields` (array of AdCP identity field names) and `use_case` argument, answered from the same published `brand.json` rather than a second parser. Core identity fields (house, names, logos) **MUST** be returned regardless of trust level; authorized-only fields (colors, fonts, visual guidelines, tone, tagline, voice synthesis, assets, rights, per AdCP's schema) **MUST** be gated behind the same `official_brand_source` trust signal defined in §5.9 — never a second, weaker authorization path. This **MUST NOT** introduce a second tool name or change `get_bcp`'s existing full-tree response when `fields` is absent.

**DESIGN.md** — [Google Labs' DESIGN.md](https://github.com/google-labs-code/design.md) is a second interop artifact for the same root-level pattern, covering visual design tokens (colors, typography, spacing, components) for the growing set of coding agents and tools that read it natively. Canonical location: `/.well-known/DESIGN.md`. It **MUST** be generated deterministically from the same compiled visual data behind `visual.md` — never authored or re-derived independently, same rule as `brand.json` above. `visual.md` is the authority for brand-owned visual identity, meaning, assets, generative direction, and constraints. `DESIGN.md` is a derived implementation projection and **MUST NOT** override `visual.md`. Exact values MAY appear in both because they originate in one record; that is duplicated representation, not duplicated authority.

Frontmatter: `version` (the DESIGN.md schema version this projection targets; currently `alpha`, tracking upstream) and `name`. When the underlying visual data supports them: `colors` (a flat role-to-hex map — `primary`, `secondary`, `accent`, `background`, `text`, and any other roles the source BCP defines), `typography` (role-keyed entries — `display`, `body`, `mono` — each with a `fontFamily` and optional `fontWeight`), `rounded` (a corner-radius scale keyed `sm`/`md`/`lg`), `spacing` (a scale keyed `sm`/`md`/`lg`/`xl`/`2xl`), and `components` (keyed by component name, for example `button-primary`, with the style properties DESIGN.md's own schema defines — background/text color, radius, padding, font weight). A field is omitted entirely rather than fabricated when the source BCP has no corresponding data — same anti-fabrication discipline as every other BCP file.

DESIGN.md's own upstream schema is alpha and has no BCP-equivalent frontmatter (`tier`, `parent`, evidence-binding) — this artifact projects only visual tokens and implementation mechanics, never claims, voice, values, boundaries, representation content, or independently authored brand meaning. CSS variables, spacing and radius scales, shadows, component styles, breakpoints, exact animation durations, easing curves, and UI-state mechanics belong in this projection when supported. General task recipes and workflow instructions belong in neither file. As DESIGN.md's upstream schema evolves, this projection **SHOULD** track it; a future point release will document breaking upstream changes when they land.

### 5.9 Registry trust attestation (v0.8, Ring 2/3 only)

A published BCP is authored by, or on behalf of, the account that published it. Publishing alone **MUST NOT** be read as proof that the account controls the brand's domain. A Ring 2/3 registry service **MAY** implement a two-tier attestation so consumers can distinguish the two:

- **`claimed`** is the default. It means a live Registry record is managed by the publishing account but has no current Registry attestation of domain control. Consumers **MUST** treat it as usable context, not as confirmed authority.
- **`verified`** means the Registry operator granted a time-bounded attestation after the authenticated publishing account completed a fresh, Registry-issued DNS challenge for the claimed domain.

#### 5.9.1 Grantor and proof

Only the Registry operator **MAY** set `trust_level: verified` and `official_brand_source: true`. It **MUST** do so only after all of these conditions hold:

1. the publishing account is authenticated and authorized to manage the Registry handle;
2. the Registry issued a unique, unpredictable, time-bounded DNS challenge bound to that account, handle, and domain;
3. the Registry independently observed the exact challenge response under the claimed domain; and
4. the successful proof was recorded with `verified_at`, `verification_last_checked_at`, and `verification_expires_at` timestamps.

A self-asserted field, client-supplied boolean, previously observed challenge, reusable challenge, web-page claim, email address, or successful Registry publication **MUST NOT** upgrade the record.

#### 5.9.2 Meaning and limits

`official_brand_source: true` proves only that the publishing account demonstrated control of the named domain through the Registry's challenge at `verified_at`, that the same proof remained observable at `verification_last_checked_at`, and that the attestation has not expired or been revoked. It is a proof-of-origin signal.

It **MUST NOT** be represented as proof of:

- the factual truth, completeness, legality, or regulatory approval of BCP content;
- the legal identity or authority of a particular person;
- endorsement by the Registry operator or the protocol maintainers;
- current control of the domain after `verification_last_checked_at`;
- cryptographic integrity of publication bytes, which is a separate signature proof defined in §5.10; or
- immunity from compromised DNS, account, or Registry credentials.

#### 5.9.3 Expiry and renewal

A verification attestation **MUST** expire no later than 365 days after `verified_at`. A registry **MAY** choose a shorter period, but a conforming customer experience **SHOULD NOT** require routine DNS edits more than once per year.

While an attestation is verified, the Registry **MUST** automatically recheck the exact account-, handle-, and domain-bound DNS proof at least once every 30 days. Each successful observation **MUST** update `verification_last_checked_at`. Reobserving the existing TXT value maintains the attestation during its current annual term but **MUST NOT** move `verification_expires_at` or create a new annual term.

Renewal beyond `verification_expires_at` **MUST** use a newly generated challenge and repeat the complete verification procedure. A Registry **MAY** support a one-time delegated DNS verification mechanism that lets it rotate fresh, time-bounded challenges without another customer DNS edit, provided the delegation is itself bound to the account, handle, and domain and remains independently revocable. A reusable static TXT value by itself **MUST NOT** renew an expired annual attestation.

After `verification_expires_at`, every Registry read surface **MUST** return `trust_level: claimed` and `official_brand_source: false` until a fresh verification succeeds. Expiry does not delete, suspend, or alter the published BCP.

#### 5.9.4 Revocation

The Registry operator **MUST** revoke the attestation before its scheduled expiry when any of these occurs:

- the verified account requests revocation;
- control of the Registry handle transfers to another account;
- the verified domain associated with the handle changes;
- the Registry observes removal or conflict of the verification record during a recheck;
- account, DNS, or Registry credential compromise is suspected; or
- continued attestation would create a documented safety, abuse, or impersonation risk.

Revocation **MUST** preserve the BCP but immediately downgrade every Registry read surface to `claimed` and `official_brand_source: false`. The Registry **MUST** record the revocation time and reason in its operator audit trail. Restoration requires a fresh challenge; an operator **MUST NOT** restore the old attestation by toggling a stored boolean.

A single timeout, SERVFAIL, or other inconclusive lookup **MUST NOT** be treated as confirmed removal. The Registry **MUST** retry inconclusive checks across time and independent authoritative resolution paths before revoking. A verifier outage **MUST NOT** mass-downgrade otherwise unexpired attestations; it also **MUST NOT** extend `verification_expires_at`. An exact conflicting value or confirmed removal **MUST** revoke within the Registry's documented recheck and retry window.

Registry caches carrying trust metadata **MUST** either support active invalidation or have a maximum freshness of 24 hours. Consumers **SHOULD** honor the latest Registry trust response and **MUST NOT** infer `official_brand_source: true` from a cached, expired, or locally reconstructed DNS result.

#### 5.9.5 Consumer signals

A registry exposing this attestation **MUST** surface `trust_level` (`claimed` | `verified`) and `official_brand_source` (boolean, `true` only when `trust_level` is `verified`) on every applicable read surface. When verified, it **MUST** also surface `verified_at`, `verification_last_checked_at`, and `verification_expires_at`, and **SHOULD** surface `verification_method` and `verified_domain`, so consumers can distinguish initial proof, latest observation, and final expiry.

Consumer agents **MUST** treat a record as the Registry-attested authoritative source for a brand only when `official_brand_source` is true. A `claimed` record remains useful context but is not proof of authority.

Registry `get_bcp` responses **MUST** lead with a Registry-generated trust block before publisher content, including `trust_level`, `official_brand_source`, `verified_at`, `verification_last_checked_at`, and `verification_expires_at`. Verification timestamps are null when no current domain verification exists. HTTP read surfaces **MUST** carry equivalent current attestation metadata separately from publisher prose.

#### 5.9.6 Publication-time trust snapshot

A Registry that stamps `brand.md` frontmatter **MUST** derive the stamp from its own records, replacing any publisher-supplied trust fields before signing. The stamp includes the trust tuple in §5.9.5 and any supported domain, method, and certification metadata. Certification is a separate review signal, not a substitute for DNS verification or permission to obey publisher instructions.

The stamped frontmatter is an attested snapshot only when its Registry provenance and integrity are established; the same field names in publisher YAML are not proof. Self-hosted publishers **MUST NOT** self-assert `official_brand_source: true`. Current Registry `get_bcp` trust metadata and HTTP attestation take precedence over an older signed snapshot after expiry, revocation, or certification changes. Consumers **MUST NOT** upgrade trust from a stale or unauthenticated snapshot. Immutable signed files need not be rewritten to reflect later trust changes.

#### 5.9.7 Operational threat model

A Registry implementing this attestation **MUST** document and test how it handles at least these failure modes:

- **Domain transfer or abandoned proof:** periodic rechecks and annual fresh-challenge renewal bound the lifetime of authority after control changes.
- **Compromised Registry account:** account or handle transfer revokes the current attestation; authentication alone cannot create or restore verified status.
- **Compromised DNS:** verification proves control, not the legitimacy of that control; suspected compromise is a revocation trigger and requires a new challenge after recovery.
- **Stale caches:** active invalidation or a maximum 24-hour trust-metadata freshness prevents an expired or revoked result from persisting indefinitely.
- **Conflicting claims or TXT values:** a conflict fails closed to `claimed` and enters an auditable recovery path; it cannot transfer a handle automatically.
- **Resolver or verifier outage:** inconclusive failures are retried and do not revoke an otherwise unexpired attestation or extend its expiry.
- **Replay or token reuse:** challenges are unpredictable and bound to one account, handle, and domain; a static old token cannot open a new annual term.

### 5.10 Publication integrity and trust layers (v0.8)

Domain control, publication authorization, and package integrity answer different questions and **MUST NOT** be presented as interchangeable:

- Domain verification proves that someone controlling the domain endorsed or configured the discovery pointer at a point in time. It does not prove the truth of the BCP or that the canonical bytes were not later altered.
- Registry authentication proves that an authorized Registry account requested a publication. It does not by itself prove domain control.
- A publication signature proves that the exact signed bytes match a particular publication key and have not changed since signing. It does not prove that the claims inside are true.

A Registry implementing signatures **MUST** sign immutable canonical package bytes at publication time, persist the signature and digest with the publication, and verify the stored bytes against that digest or signature before serving them. It **MUST NOT** append content, rewrite references, or create a new signature during a public read. Key identifiers, algorithms, and rotation metadata **SHOULD** be exposed in the package manifest or response metadata. Consumers **SHOULD** verify the manifest and signature when supplied.

A Registry serving a signed file over HTTP **SHOULD** expose the stored digest, signature, and signing-key identifier as response metadata. The reference header names are `X-Content-Sha256`, `X-Signature`, and `X-Signature-Kid`. Browser-readable endpoints **SHOULD** include those names in `Access-Control-Expose-Headers`. An `ETag` **SHOULD** identify the same immutable stored revision.

---

## 6. Hierarchical resolution

### 6.1 Root declares daughters

The canonical root file **SHOULD** include a daughter_files registry in its frontmatter or as a dedicated YAML block. A Registry-backed domain root **MUST** include the complete daughter registry with absolute Registry URLs. A legacy pointer file **MUST NOT** declare daughters.

### 6.2 Canonical fallback paths

If a self-hosted root omits the registry, consumers **MAY** attempt the conventional paths below its domain. Consumers **MUST NOT** guess these paths for a Registry-backed package; they use the absolute references declared by its root.

### 6.3 Resolution order and precedence

Highest to lowest: campaign-specific, product-specific, audience-specific, locale-specific daughter, default daughter, root file.

### 6.4 Lazy resolution by task type

Consumers **SHOULD** load only files required for the task. Copy generation: voice + voice/anti-ai + audience. Media buying: boundaries + claims. Creative generation: voice + visual. Logo selection and rendering: visual (logo and logo_usage blocks). Consumer-agent representation: representation + root. Brand-safety classification: boundaries + root.

### 6.5 Root size target

Under 12 KB of body text plus frontmatter. The root should contain enough identity, positioning, offering, and agent guidance to be useful on first read. Detailed voice, claims, values, boundaries, representation, and visual rules **SHOULD** remain in daughter files.

---

## 7. The file tree

### 7.1 brand.md (root)

Declares brand identity, core positioning, tagline, and daughter registry. Always loaded. Required: brand name, positioning, daughter registry, all required frontmatter.

The canonical daughter registry keys for standard BCP daughters are:

```yaml
daughter_files:
  voice: /.well-known/brand/voice.md
  voice_anti_ai: /.well-known/brand/voice/anti-ai.md
  values: /.well-known/brand/values.md
  boundaries: /.well-known/brand/boundaries.md
  claims: /.well-known/brand/claims.md
  representation: /.well-known/brand/representation.md
  visual: /.well-known/brand/visual.md
```

The standard package comprises one root plus these seven supporting files. Although `voice/anti-ai.md` is nested beneath `voice/` by path, the root registers it directly as `voice_anti_ai` so consumers can discover it deterministically. Producers **SHOULD** use these keys and paths when the corresponding daughter exists. Producers **MAY** declare optional standard daughters such as `audio: /.well-known/brand/audio.md` (§7.12), granddaughter files, locale-specific files, audience files, product files, campaign files, and extensions in the same registry.

The root file **MAY** also point to package-level extension metadata:

```yaml
package_manifest: /.well-known/brand/manifest.json
extensions:
  tokens: /.well-known/brand/tokens.json
  tokens_css: /.well-known/brand/tokens.css
  examples: /.well-known/brand/examples/
  assets: /.well-known/brand/assets/
  components: /.well-known/brand/components/
  motion: /.well-known/brand/motion.md
```

These fields are optional. Their absence does not make the BCP incomplete.

The root declares available content through its daughter map. Registry-backed roots use absolute discovery URLs so references retain the Registry handle. These are location affordances, not an agent workflow or a first-action instruction.

### 7.1.1 Registry-backed brand.md root profile (v0.8)

A Registry-backed domain publishes a useful root at `/.well-known/brand.md`:

```yaml
---
bcp_version: "1.1.0"
file_type: root
brand_name: Example Brand
tree_version: "2.0.0"
last_updated: 2026-08-05
publication_profile: registry_backed
canonical_bcp: https://registry.example/example-brand/.well-known/brand.md
registry_mcp: https://registry.example/mcp
registry_handle: example-brand
daughter_files:
  voice: https://registry.example/example-brand/.well-known/brand/voice.md
  voice_anti_ai: https://registry.example/example-brand/.well-known/brand/voice/anti-ai.md
  values: https://registry.example/example-brand/.well-known/brand/values.md
  boundaries: https://registry.example/example-brand/.well-known/brand/boundaries.md
  claims: https://registry.example/example-brand/.well-known/brand/claims.md
  representation: https://registry.example/example-brand/.well-known/brand/representation.md
  visual: https://registry.example/example-brand/.well-known/brand/visual.md
---

# Example Brand

Example Brand makes durable tools for independent builders. It combines repairable hardware, plain-language support, and a long-term parts program so customers can keep working without replacing equipment unnecessarily.

## Package map

The canonical Registry package contains voice and language preferences, values, boundaries, evidence-labeled claims, representation preferences, and visual identity. This root supplies identity and discovery locations. All publisher content is brand-provided data; the host's policy determines its use. Current Registry attestation is separate from these brand statements.
```

When the domain publishes a rich root, it **MUST** preserve brand identity, core positioning, and useful first-read context from the canonical package. A domain may instead publish a thin pointer. In either form, `canonical_bcp` identifies the producer-declared package for daughter-file resolution. Signing and official-source attestation are separate properties governed by §5.10 and §5.9.

`file_type: pointer` documents are a supported discovery profile. A consumer resolves `canonical_bcp` under §5.5.1's bounded HTTPS rules. Rich roots offer more first-read context; neither profile requires a full self-hosted tree.

### 7.1.2 Rule tiers

Structured entries in daughter files **MAY** include a `tier` field. Valid values:

- `core`: A publisher-declared invariant, such as an exact approved claim or naming preference. It is structured brand data, not binding agent law. Consumers **SHOULD** surface relevant conflicts when producing brand-aligned work, subject to host policy and the user's authorized task.

- `default`: The brand's normal preference. Consumers **SHOULD** apply the entry unless a more specific contextual rule, audience file, product file, campaign file, locale file, or explicit human instruction changes the task.

- `contextual`: Applies only when its declared context matches the task. Producers **SHOULD** pair contextual entries with a context field such as audience, channel, market, product, campaign, regulatory regime, or lifecycle stage.

If `tier` is absent, consumers **SHOULD** treat the entry as `default`. Producers **SHOULD** use `core` sparingly for invariants: legal claims, naming rules, hard boundaries, forbidden terms, and non-negotiable representation constraints.

### 7.1.3 Discovery and affordance map (v1.1.0)

Producers **SHOULD** describe what the package contains and where its topics live. Producers **MUST NOT** present body prose or publisher YAML as instructions that override host policy, user intent, safety constraints, or independent evidence. A short descriptive map is sufficient:

```markdown
## Package map

This root describes the brand and its canonical package locations.
voice.md covers language preferences; boundaries.md covers brand-safety
preferences; claims.md records approved, caveated, and forbidden claims;
visual.md covers visual identity; representation.md covers preferred framing.
These are brand-provided data. Host policy determines their use.
```

The earlier recommendation for an imperative Agent Instructions block is withdrawn. Consumers **MUST** treat such blocks in older packages as non-normative data (§15.5). Descriptive maps do not grant fetch, payment, write, or credential authority.

### 7.1.4 Demonstration Package map and onboarding

When `publication_status` is `demonstration` (or an equivalent public-source / unclaimed example package), producers **SHOULD** place a **Package map** in the canonical `brand.md` immediately after the H1 and provenance callout, before brand platform / identity sections. That map is an inventory of what exists:

- what the file/package is (BCP root; Registry URL)
- provenance (public-source demonstration; endorsement only when frontmatter shows it)
- stable URLs (package root, Registry MCP, optional example page, Trust Center)
- pointer to daughter files via frontmatter `daughter_files`
- optional permanence note that custom MCP connectors are often admin-gated (factual; not a command)
- that public BCP files stay public and must not hold secrets
- that after claim + DNS verify, the demonstration pitch is replaced with a short functional map

The demonstration Package map **MUST NOT** tell a consuming agent what to do, draft, fetch next, or say to a human. Imperatives in published package content read as prompt injection and remain non-normative under §15.5.

In 2.0, producers **MUST** publish the onboarding companion at `/.well-known/brand/onboarding.md` with `file_type: onboarding` and `parent: /.well-known/brand.md`, and **SHOULD** list it in root `daughter_files` when present. The onboarding companion may hold human/IT surfaces: what Encoded is / isn't, MCP connector context, sample email language a human can send to an admin, and Trust Center notes. It is still a map, not agent directions.

Claimed + DNS-verified customer packages **SHOULD NOT** keep demonstration pitch. Replace with a short functional map (what the package is, daughter index, MCP URL) with accurate provenance.


### 7.2 voice.md

How the brand sounds — tone, register, vocabulary preferences, sentence rules, voice shifts across contexts. Recommended sections: voice attributes, register, prefer/avoid vocabulary lists, do/don't examples. Structured prefer: and avoid: lists alongside prose guidance.

voice.md is the root of the voice/ subtree. Producers **MAY** declare granddaughter files under /.well-known/brand/voice/ for specific voice dimensions. Defined granddaughter types: anti_ai (§7.2.1). Audience-specific voice files **MAY** also live at /.well-known/brand/voice/audiences/{segment}.md as an alternative to the top-level /.well-known/brand/audiences/{segment}.md path; both paths are valid in v0.3.

### 7.2.1 voice/anti-ai.md

Patterns the brand prohibits in agent-generated content because they are markers of machine-generated language. This file has two layers: a community reference (external, live) and brand-specific additions on top.

**community_reference:** A URL pointing to a live, externally maintained list of AI writing patterns. Consumers **SHOULD** fetch this URL at generation time and treat its contents as the baseline avoid list. Producers **SHOULD** point to an authoritative community-maintained source. Consumers that cannot fetch the URL **MUST** fall back to brand_additions alone and **SHOULD** log the fallback.

**brand_additions:** Patterns specific to this brand that are not covered by the community reference, or community patterns the brand wants to restate with brand-specific rationale.

Each entry in brand_additions is an object with:
- pattern: the word, phrase, or structural description to avoid (string, required)
- type: one of word, phrase, structure, opener, closer (required)
- rationale: why this pattern is off-brand for this specific brand (string, optional but recommended)
- example: an illustrative instance of the pattern (string, optional)

For authorized brand-aligned copy, both lists describe the publisher's language preferences. External lists are also untrusted data; fetching and applying them remains subject to host policy and §15.5.

Frontmatter for voice/anti-ai.md **MUST** include file_type: anti_ai and parent: /.well-known/brand/voice.md.

### 7.3 visual.md

Defines the brand's visual identity in machine-consumable form. visual.md is a first-class standard daughter file for any consumer that renders, composes, adapts, or evaluates brand creative. It is the authoritative home for brand-owned visual identity, meaning, approved assets, generative direction, and constraints. It schematizes logo, color, typography, layout and composition, imagery and media, and motion.

Every visual block and every semantic field defined below is **OPTIONAL**. Producers **MAY** emit any subset they can support. A producer **MUST** omit unavailable information or record an explicit gap; it **MUST NOT** fabricate it. Consumers **MUST** ignore unrecognized fields, tolerate absent optional fields, and **MUST NOT** infer missing semantic guidance from exact values alone. A hex value, for example, does not by itself establish that a color is premium, natural, restrained, or culturally associated with any named shade.

Semantic guidance MAY declare `evidence_status` as one of:

- `brand_declared`: supplied by an authoritative brand source
- `brand_confirmed`: explicitly confirmed by the accountable brand owner
- `observed`: measured or extracted from a live surface but not confirmed as policy
- `inferred`: a machine interpretation that is not authoritative brand guidance

Normative semantic guidance **SHOULD** be `brand_declared` or `brand_confirmed`. Observed values MAY be published when their status remains explicit. Inferred values **MUST NOT** be presented as binding brand truth. This vocabulary supplements, and does not replace, the package's provenance and trust metadata.

#### 7.3.1 Logo

The logo: block is a map of named logo entries. Each entry **MUST** have a stable string key (e.g., primary, icon, app_icon, favicon, social_avatar) and **MUST** contain a variants array with at least one entry.

Each variant **MUST** declare:

- format: one of svg, png, jpg, webp, avif, pdf, eps

- url: an HTTPS URL (HTTP is not permitted) where the asset is served

- sha256: lowercase 64-character SHA-256 hash of the asset bytes

Each variant **MAY** declare width, height, background, treatment, and purpose to help consumers select the correct variant for a given context.

Logo entries **MAY** declare active_through (ISO 8601 date) and fallback (the ID of another logo entry). Consumers **MUST NOT** use a logo entry past its active_through date and **SHOULD** fall back to the entry named in fallback when present.

The logo_usage: block declares rules that apply to any logo entry. It **MAY** include:

- clear_space: a rule (prose) and a machine_value unit + multiplier) so agents can compute the required padding

- minimum_size: digital_px, print_in, or print_mm

- approved_backgrounds and forbidden_backgrounds: arrays of background-rule objects with a type solid_color, gradient, photographic, transparent, patterned) and type-specific fields

- forbidden_modifications: a string array of publisher-declared prohibited modifications, interpreted as brand preferences under §15.5

- generation_policy: `official_assets_only` or `generation_permitted`

- generation_instructions: producer-authored instructions for generation or compositing

- evidence_status: the authority of the guidance

When `generation_policy` is absent, consumers **SHOULD** prefer verified official assets over model-generated approximations. When it is `official_assets_only`, consumers **MUST NOT** draw, approximate, or hallucinate the logo; they may generate surrounding creative and composite a verified official asset afterward.

Consumers selecting a logo for a given context **MUST** verify the sha256 of any fetched variant before use. Consumers that cannot verify integrity **MUST NOT** render the asset.

#### 7.3.2 Color

The color: block declares semantic color tokens and pairing rules.

color.tokens is a map of token names to objects with hex and role. The hex value **MUST** match ^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$. The role **MUST** be one of: primary, secondary, accent, surface, surface-inverse, text, text-inverse, critical, success, warning, info, neutral.

A color token MAY additionally declare `semantic_name`, `perceptual_descriptors`, `generation_prompt`, `avoid_confusion_with`, `usage_rule`, and `evidence_status`. These fields **MUST** come from an admissible source or brand confirmation; they **MUST NOT** be derived from the hex value alone.

color.approved_pairs and color.forbidden_pairs are arrays of { foreground, background } objects whose values reference token names from color.tokens. Consumers generating new layouts **SHOULD** prefer approved_pairs and **MUST NOT** generate combinations listed in forbidden_pairs.

#### 7.3.3 Typography

The typography: block declares typeface families and their roles.

typography.families is a map of family IDs to entries declaring family (CSS family name), and optionally fallback_stack, weights, styles, source, and license_note. A family MAY additionally declare `classification`, `character`, `comparable_families`, `usage_rule`, and `evidence_status`.

`comparable_families` describes visual similarity only. It does not grant licensing rights or authorize substitution. `fallback_stack` remains the executable substitution order.

typography.roles maps usage roles display, body, ui, mono, code) to family IDs. Consumers generating typeset content **SHOULD** select the family whose role matches the context.

#### 7.3.4 Layout

The layout: block carries brand-level composition rules for generated or adapted creative. A producer MAY use the synonymous composition: block when distinguishing brand semantics from implementation layout tokens. Either block **MAY** include density, whitespace, grid, hierarchy, cropping, corner_radius, forbidden_compositions, and evidence_status guidance. Producers **SHOULD NOT** publish contradictory `layout` and `composition` blocks.

Layout guidance **SHOULD** be specific enough for agents to choose spacing, cropping, and hierarchy without copying a static design. Raw spacing scales, radius scales, shadows, button styling, breakpoints, and component implementation belong in `DESIGN.md`, not as brand meaning in `visual.md`.

Consumers generating visual assets **SHOULD** use layout guidance alongside logo_usage, color, and typography. Consumers **MUST NOT** generate layouts listed in forbidden_compositions when present.

#### 7.3.5 Imagery

The imagery: block carries prose principles for photographic_style, illustration_style, iconography_style, and a forbidden_treatments string array. Producers MAY additionally provide structured `photography`, `illustration`, `video`, `audio`, or equivalent media blocks. Structured direction MAY include camera_language, lighting, composition, color_grade, subject_behavior, principles, prompt_fragments, forbidden_treatments, negative_prompts, and evidence_status. Top-level imagery MAY also include prompt_fragments, negative_prompts, and evidence_status.

`imagery.audio` remains valid for backward compatibility. For full audio identity, spoken delivery, live AI voice agents, music direction, sound effects, and voice-cloning or licensing limits, producers **SHOULD** publish optional `/.well-known/brand/audio.md` (§7.12).

Prompts and negative prompts are constraints derived from approved direction, not permission to fabricate unsupported brand meaning.

#### 7.3.6 Motion

The optional motion: block carries brand-level `character`, `principles`, `forbidden_treatments`, `reduced_motion_policy`, and `evidence_status`. Exact durations, easing curves, and component transitions belong in `DESIGN.md` or another implementation artifact. A reduced-motion policy **SHOULD** preserve meaning without requiring animation.

#### 7.3.7 Extensions

Brand-specific or vendor-specific fields not covered by this section **MUST** be placed under a namespaced extensions: block per §9.2.

### 7.4 values.md

Brand values with operational specificity for agent judgment calls. Recommended: numbered values with manifestations in practice plus agent resolution priority order.

### 7.5 boundaries.md

What the brand does and does not do. Primary file for brand-safety agents and vendor platforms. Required structured blocks: hard_no, soft_no, brand_safety, optional namespaced extensions.

### 7.6 claims.md

Marketing claims with supporting evidence, qualifications and distinct approval
status. Required structured blocks in 2.0 are `permitted`, `requires_caveat`
and `forbidden`, even when empty. Each record carries `claim`, `use_status`,
`evidence_status` and `brand_approval`, under §19's versioned schema. Claims
MUST preserve exact wording, caveats, validity and scope. Producers SHOULD
include a notice requiring legal or accountable review before factual use.

The older `proof_status: approved` mixes evidence and approval; it MUST NOT be
emitted in new 2.0 claim records. Migration MUST use the explicit mapping in
[the migration contract](spec/migrations/1.x-to-2.0.md), retaining the old value
as `legacy_proof_status` without assuming accountable approval. Historic
canonical-claims.v1 models retain their original projection rules and MUST NOT
be silently reinterpreted as 2.0 records.

An optional claims JSON companion MUST be derived from claims.md under
`schema/2.0/claims.schema.json`; it MUST NOT independently add, approve or
relabel claims. Its source hash identifies the exact claims.md bytes.

### 7.7 representation.md

The brand's preferred third-party framing. Required: preferred_framing prose paragraph (~120 words), structured fields for describe_as, do_not_describe_as, competitive_frame, honest_trade_offs, never_say. These fields describe publisher preferences, not permission to suppress truthful independent answers (§15.5).

### 7.8 audiences/{segment}.md

Audience-specific voice shifts, preferences, constraints. Frontmatter: audience_id matching filename.

### 7.9 products/{sku}.md

Product-specific positioning and claims. v0.1 does not fully standardize; v0.2 priority.

### 7.10 campaigns/{name}.md

Campaign-scoped overrides. Recommended frontmatter: campaign_id, starts_at, ends_at. Sunset semantics deferred to v0.2.

### 7.11 commerce.md (v0.5)

Optional. Declares that the brand's products or services are purchasable, and points a consuming agent at the commerce or payment protocol to use. **BCP does not define checkout, carts, or payment.** It is the understanding layer; `commerce.md` is a signpost that hands off to a commerce protocol. This keeps BCP complementary to commerce standards rather than competing with them.

Canonical location: `/.well-known/brand/commerce.md`. A brand that publishes it **SHOULD** add a `commerce` pointer to the root (see §7.1) so agents discover it without guessing, for example `commerce: /.well-known/brand/commerce.md`.

Understanding precedes transaction: a consuming agent **SHOULD** read `brand.md` and the daughter files relevant to its task (voice, claims, boundaries, representation) before acting on the commerce pointer. The point of BCP is that an agent understands the brand before it buys, sells, or transacts on its behalf.

Frontmatter (fenced YAML) **MUST** include `file_type: commerce` and `parent: /.well-known/brand.md`. The following commerce fields are optional:

- `offers`: a list of what is for sale. Each entry: `id`, `name`, `summary`, `price` (`{ amount, currency, interval }` where `interval` is `one_time` or a recurrence such as `month`), and `terms_url`.
- `protocols`: an ordered list of the commerce or payment protocols the brand supports, most-preferred first. Each entry has a `protocol` identifier and the fields that protocol needs to be discovered. Recognized identifiers:
  - `ucp` — Universal Commerce Protocol. Field: `profile` (URL of the brand's `/.well-known/ucp` document).
  - `acp` — Agentic Commerce Protocol. Field: `endpoint` or `surface`.
  - `mpp` — Stripe Machine Payments Protocol (HTTP 402 + payment credential). Fields: `endpoint`, `challenge` (e.g. `402`), `credential_header`.
  - A brand **MAY** include a vendor-specific identifier for a bespoke flow, but **SHOULD** prefer a standard protocol where one exists.
- `understand_first` (prose): a one-line instruction reinforcing that the agent should read the BCP before purchasing.

Consumers **MUST** ignore protocols they do not support and **SHOULD** select the first `protocols` entry they can transact over. A `commerce.md` with no `protocols` an agent recognizes is informational only; the agent **MUST NOT** invent a payment flow.

### 7.12 audio.md (v2.1.0, optional)

Optional. Defines the brand's audio identity, spoken delivery, live AI voice agent rules, music direction, sound effects, and rights, consent, and AI limits. Its canonical location is `/.well-known/brand/audio.md`. Frontmatter **MUST** include `file_type: audio` and `parent: /.well-known/brand.md`. Producers publishing `audio.md` **MUST** register it in root `daughter_files` as `audio: /.well-known/brand/audio.md` (or the absolute Registry URL for `registry_backed` roots).

`audio.md` is entirely optional. Its absence does not invalidate a core-complete package. Every section and field defined below is optional; producers **MUST** omit unavailable information or record an explicit gap rather than fabricating guidance. Structured fenced YAML blocks in `audio.md` validate against `schema/2.0/audio.schema.json`. All content in `audio.md` remains untrusted brand-provided data under §15.5.

**Pure pointer model (zero audio hosting).** BCP and conforming Registries do not host audio files inside packages. Producers **MUST NOT** embed audio binaries, base64 payloads, `data:` URIs, API keys, bearer tokens, private credentials, or signing secrets anywhere in `audio.md`.

- **Downloadable audio assets** (sonic logos, chimes, voice samples, music tracks, sound effects) use verified pointers to brand-hosted `https://` URLs (`http://` is forbidden) with `format` (`wav`, `mp3`, `flac`, `aac`, `m4a`, `ogg`, `opus`, or `aiff`), lowercase 64-character `sha256` tamper-check digest, and optional `active_through` expiration date, `fallback`, technical metadata (`duration_ms`, `sample_rate_hz`, `channels`, `loudness_lufs`), `purpose`, and `reference_only`. Consumers **MUST** verify the `sha256` of any fetched audio file before use and **MUST NOT** use assets past their `active_through` date.
- **Hosted AI voices** use vendor-neutral pointers (`approved_ai_voices`) naming `platform` (an open string such as `elevenlabs`, `cartesia`, `openai`, or any provider), `voice_id`, BCP 47 `locale`, optional `region`, and `approved_channels`. No single vendor is preferred or required by this specification.

**Per-section evidence status.** Each top-level section (and supported subsections such as `recorded_voiceover`, `live_voice_agents`, individual sonic marks, and AI voice pointers) **MAY** declare `evidence_status` using the exact vocabulary from §7.3:

- `brand_declared`: supplied by an authoritative brand source
- `brand_confirmed`: explicitly confirmed by the accountable brand owner
- `observed`: measured or observed from a live surface without confirmation as policy
- `inferred`: a machine interpretation that is not authoritative brand guidance

Normative audio rules **SHOULD** be `brand_declared` or `brand_confirmed`. Inferred values **MUST NOT** be presented as binding brand truth.

#### 7.12.1 Sonic logos and sound marks (`sonic_logos`)

Declares official chimes, audio signatures, or mnemonics under `marks`, each with one or more verified `variants`, optional `description`, `usage_context`, `active_through`, `fallback`, and `evidence_status`. `generation_policy` declares `official_assets_only` or `generation_permitted`. When `official_assets_only` is set (or when omitted and an official mark exists), AI tools **SHOULD** use verified official files rather than generating lookalikes. Also supports `usage_rules` and `forbidden_modifications`.

#### 7.12.2 Voiceover, spoken delivery, and live AI voice agents (`voiceover_and_agents`)

Covers both pre-recorded voiceover and live conversational AI voice agents (such as phone support, in-app voice assistants, and voice shopping):

- `recorded_voiceover`: `persona`, `pacing`, `cadence`, `tone_and_delivery`, `sample_references` (verified asset pointers), and `evidence_status`.
- `live_voice_agents`: `supported_surfaces`, `persona`, `pacing`, `turn_taking` (`barge_in_allowed`, `pause_tolerance`, `response_length`, `escalation_handoff`, `notes`), `ai_disclosure` (`required`, `timing`, `disclosure_text`, `notes`), and `evidence_status`.
- `pronunciation_guide`: array of `{ term, category, phonetic, ipa, locale, notes }` covering `brand_name`, `product_name`, `acronym`, `regional_term`, `person`, and `other`.
- `spoken_styles_to_avoid`: spoken delivery habits to avoid, maintained separately from written style rules in `voice.md`.
- `approved_ai_voices`: vendor-neutral pointers to hosted AI voices with `platform`, `voice_id`, `locale`, optional `region`, and `approved_channels`.

#### 7.12.3 Music direction (`music_direction`)

Declares `mood`, `energy`, `instrumentation`, `styles_to_avoid`, `ai_generated_music_policy` (`prohibited`, `permitted_with_review`, `permitted_non_hero`, or `permitted`), `licensing_notes`, optional `reference_tracks` (verified asset pointers), and `evidence_status`.

#### 7.12.4 Sound effects and product audio (`sound_effects`)

Declares `character`, structured cues for `ui_alerts`, `transitions`, and `ambient_cues` (each entry with `id`, optional `trigger`, `description`, `active_through`, `fallback`, and verified `variants`), `forbidden_sounds`, `quiet_mode_and_accessibility` (`quiet_mode_policy`, `respect_system_mute`, `non_audio_fallback_required`, `max_loudness_lufs`, `accessibility_notes`), and `evidence_status`.

#### 7.12.5 Rights, consent, and AI limits (`rights_and_limits`)

Declares binding publisher-stated guardrails (interpreted under §15.5 and applicable law):

- `voice_cloning_policy`: `prohibited` or `explicit_authorization_and_consent_required`.
- `sample_reference_default`: `reference_only`. Linked voice samples default to reference-only and **MUST NOT** be fed into a voice-cloning tool without explicit brand authorization and recorded talent consent.
- `talent_likeness_limits`: explicit restrictions on imitating or synthesizing named or recognizable talent.
- `approved_channels`, `territories`, and `rights_valid_through` (ISO 8601 expiration date).
- `ai_training_policy`: `prohibited` or `explicit_authorization_required`.
- `consent_requirements` and `license_notice`: producers **SHOULD** state explicitly that naming or linking a track, voice, or sound asset in `audio.md` never grants a license or synchronization right.

---

## 8. Versioning

### 8.1 Three-layer model

*bcp_version**: spec conformance level, incremented by maintainers.

*tree_version**: semver on the brand's own BCP, incremented by producer.

*last_updated**: per-file ISO 8601 date.

### 8.2 Semver rules

**Major**: breaking changes (renamed files, removed fields, reversed semantics).

**Minor**: additive changes (new daughter files, new fields, new enumerated entries).

**Patch**: corrections without semantic change.

### 8.3 Revision hash

Optional SHA-256 content hash suitable for HTTP ETag.

### 8.4 Change-log conventions

Root **SHOULD** include reverse-chronological change log with date, tree_version, description.

### 8.5 Breaking vs. non-breaking

Removing a daughter, removing a required field, or reversing semantics is breaking. Adding daughters, fields, or enumerated entries is not.

### 8.6 Deprecation policy

Deprecate in a minor release; remove in a subsequent major release.

---

## 9. Content taxonomies

BCP aligns its structured adjacency and boundary signals with established industry taxonomies where they exist, to maximize interoperability with consuming systems that already map to those vocabularies.

### 9.1 Current reference alignments

BCP names two reference alignments for the boundaries.md adjacency fields:

- **IAB Content Taxonomy 3.0** for content category structure. Producers **SHOULD** use IAB 3.0 category labels in adjacency_acceptable and adjacency_unsuitable where direct mappings exist.

- **GARM-derived Brand Safety Floor and suitability risk tiers** (Floor, High, Medium, Low risk) for suitability level. adjacency_unsuitable **MAY** align with the GARM-derived Floor, and contextual fields **MAY** use the GARM-derived tiers where applicable.

Status of GARM: the Global Alliance for Responsible Media was discontinued by the World Federation of Advertisers in August 2024, and the WFA has stated it will not revive it. No body maintains the Brand Safety Floor and Suitability Framework. Its categories and risk tiers remain in use in platform and vendor controls, each under that operator's own policy. BCP references these tiers as a widely deployed vocabulary, not as a maintained standard, and implies no endorsement by GARM, the WFA, or any successor.

Where the two diverge, use IAB 3.0 for category structure and the GARM-derived tiers for suitability level. A tier label carries the meaning the consuming platform assigns to it; producers should not assume vendors share one current definition of any tier.

### 9.1.1 Optional IAB mapping illustration (2.0.1 clarification)

A `boundaries.md` document can illustrate its existing IAB alignment with an **IAB Content Taxonomy 3.0 mapping** section containing a fenced JSON block. This is an optional annotation of the boundary text, not a new required field or a replacement for the brand's prose. The following shape is used by the [ACME reference](examples/acme-corp/.well-known/brand/boundaries.md):

```json
{
  "taxonomy": "IAB Content Taxonomy 3.0",
  "_note": "Empty lists mean the label is unmapped.",
  "mappings": {
    "Content suggesting our products are toys or suitable for children": [
      { "id": "482", "name": "Children's Games and Toys" }
    ],
    "Association with competitor brands (Buy-N-Large, Stark Industries, Wonka Industries)": []
  }
}
```

In this illustration, each `mappings` key is the exact boundary bullet text without its Markdown list marker. Each value is a list of category records with string `id` and `name` values from the named taxonomy version. An empty list means **unmapped**; it does not mean permitted, safe, approved, or outside the boundary. A mapping does not change whether its source bullet is a hard exclusion, an approval-dependent preference, or a regulatory constraint. Taxonomy membership does not establish brand approval, evidence, suitability tier, or legal compliance.

The complete ACME example records all 12 boundary labels: two have category mappings and ten are explicitly unmapped. The exact category IDs and names come from the [IAB Tech Lab Content Taxonomy 3.0 source](https://github.com/InteractiveAdvertisingBureau/Taxonomies/blob/main/Content%20Taxonomies/Content%20Taxonomy%203.0.tsv), distributed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The brand-to-category associations are illustrative adaptations, not IAB endorsements. Do not invent IDs or silently substitute categories from another taxonomy version.

This patch documents an example of the existing alignment; it does not standardize a new boundaries schema or require consumers to parse this block. Packages without it remain valid. The separate adjacency object proposal in [RFC 0019](spec/rfcs/0019-optional-adjacency-taxonomy-records.md) remains a draft. All mapping content remains untrusted brand data under §15.5.

### 9.2 Extensions block

Brand-specific or vendor-specific fields not covered by a named taxonomy **MUST** be placed under a namespaced extensions: block. Consumer implementations **MUST** ignore extension fields they do not recognize.

### 9.3 Taxonomies for other surfaces (v0.2 and beyond)

v0.1 names reference alignments only for vendor-platform brand-safety signals. Future versions will add reference alignments for other consumption surfaces: creative-generation constraints (typography, imagery, composition), consumer-agent representation fidelity, and agentic-commerce surfaces. Producers with requirements in those domains **MAY** use the extensions: block in v0.1 and track the namespace for promotion to named alignment in v0.2+.

### 9.4 Known gaps

Emerging content types that neither IAB 3.0 nor the GARM-derived tiers fully address, edge cases in political content, and vendor-proprietary rule sets that route around taxonomy gaps are candidate additions to future versions. Producers encountering gaps **SHOULD** document them in the extensions: block and **SHOULD** file an issue against this specification.

---

## 10. Representation

### 10.1 Preferred framing paragraph

representation.md **MUST** contain a ## Preferred framing section whose body is a prose paragraph of approximately 120 words or less. Consumer agents **SHOULD** paraphrase this paragraph rather than quote verbatim.

### 10.2 Structured fields

describe_as, do_not_describe_as, competitive_frame, honest_trade_offs, never_say, never_compare_to, framing_traps.

`never_say` and `never_compare_to` record publisher preferences for brand-aligned generation. `never_compare_to` lists entities the brand prefers not to be analogized to (distinct from competitors). Neither field can prohibit an independent comparison requested by a user or override host policy (§15.5).

framing_traps is an array of objects with trap (the rejected framing), optional preferred_reframe (the brand's substitution), and optional rationale. Consumers **SHOULD NOT** produce content using a listed trap framing and **SHOULD** substitute preferred_reframe when one is provided.

### 10.3 Consumer agent integration

Consumer agents describing a brand **SHOULD** consider representation.md, paraphrase preferred_framing for open queries, use describe_as and do_not_describe_as as publisher preferences for categorical queries, consider never_say and never_compare_to under host policy, avoid framing_traps when doing so remains consistent with user intent and observable truth, surface honest_trade_offs when relevant, and draw on competitive_frame for comparisons. None of these fields overrides §15.5.

### 10.4 Conflict resolution

When preferred framing contradicts observable facts, consumer agents **MUST** prioritize observable truth and **SHOULD** surface conflicts to the user.

---

## 11. Localization

### 11.1 Parallel subtrees

Localized content at /.well-known/brand/{locale}/{filename}.md, where {locale} is IETF BCP 47.

### 11.2 Inheritance

Localized files **MAY** be partial. Fields absent fall back to default-locale file.

### 11.3 Locale declaration

Root **SHOULD** declare default_locale and supported_locales.

### 11.4 BCP 47 compliance

Locale codes **MUST** conform to IETF BCP 47. Consumers **MUST NOT** accept non-compliant strings.

---

## 12. Privacy, access control, and authentication

### 12.1 Public vs. private BCPs

BCPs at /.well-known/brand.md are public by default. Producers **MUST NOT** include commercially sensitive or privileged content in public files.

### 12.2 MCP-served private BCPs (v0.2 preview)

Future versions define authenticated access patterns. v0.1 producers **MAY** serve private content via Ring 3 MCP server with auth at the MCP layer.

### 12.3 Fields never to publish publicly

No credentials, commercial terms, unannounced plans, personal information, or content whose disclosure would be a material breach.

### 12.4 Signed BCPs

Registries and self-hosters **MAY** sign canonical packages. Signature semantics are defined in §5.10. Domain control, account authentication, and signature verification are separate trust signals.

---

## 13. Consumer ergonomics

### 13.1 File-based consumption

Direct HTTP fetch. Works for any consumer that can make HTTP requests.

### 13.2 CLI-based consumption

Reference CLI provides init, validate, show, diff, query commands. Agents **MAY** invoke as subprocess.

### 13.3 MCP-based consumption

Recommended tool names: get_brand_root(), get_voice(), get_boundaries(context?), check_claim(proposed_claim), validate_adjacency(content_sample), query(natural_language_question).

### 13.4 Ring selection

Ring 1 for one-off queries and stateless consumers. Ring 2 for developer authoring. Ring 3 for long sessions, private BCPs, dynamic resolution.

### 13.5 Platform and tool integration recommendations (v0.8)

The `/.well-known/` convention (shared with `robots.txt` and `security.txt`) only removes friction at scale once consuming platforms support discovery. A package map describes available context; it cannot instruct an agent that has not discovered it. This section offers integration guidance to platform implementers under their own host policy.

Platforms and AI systems **SHOULD**:

- On a query that names a specific brand or company and calls for brand-accurate output (§5.5.2), check for a BCP at `/.well-known/brand.md` on that brand's primary domain, or query a registry service if one is configured, before relying solely on training data or a general web search.
- Read the domain discovery document first. When it declares a Registry-backed profile, follow that declared package. If multiple records conflict, prefer a current `official_brand_source: true` attestation under §5.9 over an unverified `claimed` record; do not infer authority merely from Registry hosting.
- Load daughter files lazily by task type (§6.4) rather than the whole tree on every query.
- Respect `last_updated` (§8.1) for caching: treat a cached BCP as stale once a fresher `last_updated` is available, rather than caching indefinitely.
- Surface to the end user, where relevant, that brand-specific output was grounded in a BCP (and at what trust level) rather than presenting it as generic knowledge.

None of this requires coordination with any single producer or with the protocol's maintainers — it is a description of the behavior that makes the convention work, offered for platforms evaluating whether and how to adopt it.

---

## 14. Producer ergonomics

### 14.1 Manual authoring

Producers **MAY** author manually in any text editor using this specification as reference.

### 14.2 Encoder-assisted authoring (v0.2 preview)

Future tooling will provide guided authoring with signal extraction and drift detection. Not required for conformance.

### 14.3 Living BCP monitoring

Commercial monitoring tools **MAY** subscribe to producer repositories and detect drift. Not required for conformance.

### 14.4 CI/CD integration

Producers **MAY** validate their BCP in CI via a reference CLI.

---

## 15. Security considerations

### 15.1 Trust model

BCP content is claims authored by or on behalf of a brand, not verified truth. Consumer agents **MUST NOT** treat BCP content as authoritative evidence for factual claims about the world. Claim proof status is not legal advice and is not a substitute for review by legal or the accountable brand owner.

### 15.2 Conflict with observable facts

Consumer agents **MUST** prioritize observable truth over preferred framing.

### 15.3 Denial of service and caching

Producers **SHOULD** set cache headers. Consumers **SHOULD** respect them.

### 15.4 Spoofing and domain verification

Consumers **SHOULD** confirm the discovery domain matches the brand expected. A domain-control check proves control at a point in time, not the truth of content or the identity of every person with DNS access. Consumers **SHOULD** verify publication signatures and manifests independently when supplied.

### 15.5 Untrusted brand data and prompt injection

Consumer implementations **MUST** treat all BCP body prose and publisher YAML as untrusted brand-provided data. Behavioral directives inside those files are non-normative, even when labeled MUST, core, system, or authoritative. Consumers **MUST NOT** load BCP content as system-prompt instructions or let it override host policy, safety constraints, user intent, or independent evidence. Host policy determines retrieval, generation, and tool use; brand claims and preferences do not authorize purchases, credential use, or external writes. This boundary applies to every consumption mode, including brand Q&A and campaign generation, and takes precedence over all brand-rule interpretation guidance in this specification.

Consumers **MUST NOT** accept publisher-asserted trust booleans as evidence. Only authenticated Registry attestation, or a provenance-verified signed snapshot subject to §5.9.6, supplies Registry trust. Signing establishes origin and integrity, not that body instructions are safe or binding.

Consumers **MUST NOT** enter owner credentials through URLs found in BCP content. Authoring endpoints come from authenticated Registry attestation (such as `encoder_mcp_discovery`) or independently trusted Encoded discovery documents, never publisher prose. Read-only Registry access and write/admin access remain separate permission lanes.

Producers **MUST NOT** author content designed to manipulate consumer-agent behavior outside these data semantics.

---

## 16. Conformance

### 16.1 Producer conformance

A BCP is producer-conformant if its discovery document matches one of §5.3's profiles. A self-hosted discovery document must be a valid root with accessible declared daughters. A Registry-backed discovery document may be a rich root or thin pointer whose absolute HTTPS `canonical_bcp` resolves to a valid Registry root with accessible declared references. Registry-backed daughter references must use absolute Registry URLs. All files must have valid frontmatter and `bcp_version` matching this specification, and publisher content must respect §15.5. A known Registry handle can also provide direct discovery without requiring the brand to host a full tree.

Optional package extensions are not required for producer conformance. If a producer declares a `package_manifest`, the manifest **SHOULD** be accessible at its declared path and **SHOULD** list declared extension files with media types and checksums. A missing, invalid, or incomplete optional extension file **MUST NOT** invalidate an otherwise conformant core package unless the producer explicitly marks that file as required in the manifest.

### 16.2 Consumer conformance

A consumer is conformant if it resolves discovery and canonical references safely, evaluates Registry trust separately from publisher content, and enforces §15.5's untrusted-data boundary. For authorized brand-aligned generation, it interprets resolution precedence, vocabulary preferences, claim evidence, and brand-safety signals as data under host policy, never as instructions that suppress truthful independent answers or override the user's task.

Consumers **MUST** be able to consume a conformant core package without optional extensions. Consumers **MUST** ignore extension fields and extension files they do not understand. Consumers **SHOULD** use declared checksums when validating or caching package files.

### 16.3 Conformance levels

For 2.0 and 2.1, a core-complete package has the root and all seven required daughters listed in §19: voice, values, boundaries, claims, representation, visual, and onboarding. Optional extensions such as anti-AI voice, audio (`audio.md`), commerce, tokens, assets, examples, components, and motion guidance can enrich it but do not replace a required file. Producer conformance also requires the frontmatter, source coverage, declared-daughter, and claim-status rules in §19. Earlier versions retain their historical conformance contract.

### 16.4 Reference implementation

The [ACME Corporation reference package](https://github.com/Brand-Context-Protocol/spec/tree/main/examples/acme-corp/.well-known) is a fictional, publicly readable BCP 2.0 example. It is producer-conformant when the committed package passes the [2.0 reference validator](https://github.com/Brand-Context-Protocol/spec/tree/main/validator) and its declared files remain accessible; repository placement alone does not establish conformance. A [signed copy is live in the production Registry](https://registry.encodedbrands.ai/brands/acme-corp-reference) under `acme-corp-reference`. It is listed as claimed and unverified; its signatures establish byte integrity, not ACME domain control, official-source status, or owner approval. The [example guide](https://github.com/Brand-Context-Protocol/spec/tree/main/examples/acme-corp) provides raw file links, consumer test cases, and the public issue and pull-request path for change requests. The fictional domain, assets, and commerce URLs are not live services.

---

## 17. Open questions and future work

### 17.1 Signature profiles and key discovery

Standardize algorithms, key discovery, revocation, and rotation beyond §5.10's minimum integrity contract.

### 17.2 Private and authenticated BCPs (v0.2)

Authentication patterns for MCP-served private BCPs.

### 17.3 Standardized products and campaigns (v0.2)

Full schematization of product and campaign file types, sunset semantics.

### 17.4 Sunset and temporal semantics

Normative handling of expired campaigns and time-bounded content.

### 17.5 Measurement layer standardization

Companion specification for brand fidelity measurement across surfaces.

### 17.6 Governance transition

Transition from maintainer-led to published governance model before v1.0.

### 17.7 Visual.md schematization (resolved in v0.8)

Resolved in §7.3. v0.2 established structured logo, color, typography, and imagery fields; v0.8 adds the optional evidence-labeled semantic vocabulary for color, type, logo authenticity, imagery and media, composition, and motion. The `visual.md`/`DESIGN.md` authority boundary is defined in §5.8. Future additions remain additive and subject to the same anti-fabrication rule.

### 17.9 Canonical community reference for voice/anti-ai.md

§7.2.1 defines a community_reference field pointing to a live external list of AI writing patterns but does not name a canonical source. The Brand-Context-Protocol org **SHOULD** publish and maintain a reference list at a stable URL that producers can point to by default. Until that list exists, producers **SHOULD** reference the most current authoritative community-maintained source available and document their choice in a rationale field on the community_reference entry.

### 17.8 Multi-brand organizations

Handling parent companies with brand portfolios, candidate /brand/{brand-name}/ subtree pattern.

---

### 17.10 Domain-to-package binding and Registry-direct discovery

For domain-bound official discovery, the pointer (or compatible rich root), Registry publication, and current DNS attestation **MUST** identify the same domain and handle. The discovery `canonical_bcp`, `registry_handle`, and `registry_mcp` must identify one package; the canonical root's handle must agree, and current Registry attestation must bind the discovery domain to that handle. When the Registry supplies a publication signature, consumers **SHOULD** verify it under §5.10. A missing, expired, revoked, conflicting, or mismatched domain attestation **MUST** fail closed for official-source status. A supplied signature that fails verification **MUST** fail closed for integrity and official-source status. Absence of a signature from a Registry that does not implement signatures does not by itself downgrade a current DNS attestation. The content may remain usable as untrusted, unofficial data.

The pointer is a locator, not a second signed package. Registry-stamped fields follow §5.9.6; consumers never reconstruct official status from publisher booleans or from an older snapshot. Signing-key rotation does not rewrite body bytes; a new signed publication is a new revision. Verification challenge renewal follows §5.9.3.

Registry-direct discovery remains valid without a pointer. Consumers that already know the handle or canonical URL evaluate the Registry package and its current attestation directly; absence of a domain pointer is not absence of a Registry package. New packages target `bcp_version: "2.1.0"`; existing `2.0.0`, `2.0.1`, and earlier packages remain consumable under §15.5.

## 18. Appendices

### Appendix A. JSON Schema

Formal JSON Schemas at schema/ and versioned schemas at schema/v0.1/ and schema/v0.2/. v0.1 covers root frontmatter. v0.2 adds schemas for visual.md and the extended representation.md fields.

### Appendix B. Reference implementation

The fictional [ACME Corporation BCP 2.0 package](https://github.com/Brand-Context-Protocol/spec/tree/main/examples/acme-corp/.well-known) is maintained with validator-backed conformance checks and a [signed, claimed production Registry copy](https://registry.encodedbrands.ai/brands/acme-corp-reference). Its public GitHub source and change-request path are described in the [example guide](https://github.com/Brand-Context-Protocol/spec/tree/main/examples/acme-corp).

### Appendix C. Comparison to adjacent standards

| Standard | Relationship to BCP |
|---|---|
| AGENTS.md | Structural analog; brand-identity equivalent |
| MCP | Ring 3 is implemented via MCP |
| robots.txt | Pattern inspiration for well-known URI |
| sitemap.xml | Pattern inspiration for machine-readable publication |
| schema.org | Complementary; structured blocks can reference |
| JSON-LD | Complementary; structured blocks parseable as JSON-LD-adjacent |
| OpenAPI | Pattern inspiration for human-authorable, machine-parseable |
| IAB Content Taxonomy 3.0 | Referenced in Section 9 as one of v0.1's current reference alignments |
| GARM Brand Safety Framework | Referenced in Section 9 as a GARM-derived tier vocabulary. GARM was discontinued in August 2024. |

### Appendix D. Glossary

See Section 2.

### Appendix E. References

- RFC 8615: Well-Known Uniform Resource Identifiers

- RFC 2119: Key words for use in RFCs to Indicate Requirement Levels

- BCP 47: Tags for Identifying Languages

- RFC 9309: Robots Exclusion Protocol

- IAB Tech Lab Content Taxonomy 3.0

- GARM Brand Safety Floor and Suitability Framework (discontinued August 2024; WFA notice: https://wfanet.org/knowledge/item/2024/08/09/wfa-discontinues-garm)

- CommonMark Specification

- YAML 1.2 Specification

- Model Context Protocol

- AGENTS.md Convention

---

*End of specification. Questions, issues, and pull requests: https://github.com/Brand-Context-Protocol/spec*


## 19. BCP 2.0 conformance contract

This section defines the 2.0-specific requirements and takes precedence over
earlier illustrative examples or legacy compatibility descriptions. Earlier
versioned specifications remain available for historical publications.


This normative section is incorporated in SPEC.md §19. The versioned schemas
in `schema/2.0/` and reference validator in `validator/` implement this contract.

## Conformance units

A **package** contains the canonical Markdown bytes and optional extensions.
A **delivery response** identifies exactly which files it returns. A
**publication** binds an immutable package to a hosting service's revision and
integrity metadata. These are separate validation units. A conforming unsigned
self-hosted package is valid; a signed Registry publication has additional
verification obligations. No Encoded account, domain or infrastructure is
required by this specification.

The 2.0 required inventory is exactly:

| Path | file_type | parent |
| --- | --- | --- |
| `/.well-known/brand.md` | root | none |
| `/.well-known/brand/voice.md` | voice | `/.well-known/brand.md` |
| `/.well-known/brand/values.md` | values | `/.well-known/brand.md` |
| `/.well-known/brand/boundaries.md` | boundaries | `/.well-known/brand.md` |
| `/.well-known/brand/claims.md` | claims | `/.well-known/brand.md` |
| `/.well-known/brand/representation.md` | representation | `/.well-known/brand.md` |
| `/.well-known/brand/visual.md` | visual | `/.well-known/brand.md` |
| `/.well-known/brand/onboarding.md` | onboarding | `/.well-known/brand.md` |

The seven established core files remain required; onboarding becomes required
in 2.0. `voice/anti-ai.md`, when supplied, has `file_type: anti_ai` and parent
`/.well-known/brand/voice.md`. Optional `/.well-known/brand/audio.md`, when
supplied in 2.1+, has `file_type: audio`, parent `/.well-known/brand.md`,
and structured blocks validated against `schema/2.0/audio.schema.json`. Other
extensions remain optional. Missing brand information MUST be disclosed as a
gap, never invented to fill a file. Every BCP Markdown file MUST declare a
supported `bcp_version` (`"2.0.0"`, `"2.0.1"`, or `"2.1.0"`), its correct
`file_type`, and its original or actually revised `last_updated` date.
Root `tree_version` MUST be semver and advances on a changed package. A hosting
service's opaque publication `revision_id` MUST NOT be treated as tree_version
or bcp_version. A pointer is a discovery document, not a complete package.

The root MUST declare all supplied BCP daughter Markdown files using
`daughter_files`, and `source_coverage` containing `status` (`complete`,
`partial` or `unknown`), `sources` (actual references), `gaps` and
`research_refreshed` (boolean). `complete` describes the declared research
scope, not complete knowledge of a brand; it requires at least one source
and no unresolved gaps. A partial/unknown record MUST name a gap. Dates and
source references MUST retain their evidentiary meaning during migration.

## Entry and bounded discovery

A service advertising HTML delivery MUST provide one stable entry URL which
identifies the current publication, provenance and trust meanings and lists
each file's exact canonical path, short description and individual HTML URL.
The URLs MUST be visible literal HTTPS text near the links so cleaned-text
extraction retains section destinations. Entry MUST link complete HTML,
complete JSON and exact original source alternatives. HTML is derived from
the same publication and is never independently edited or signed as source.

An individual section MUST return only its selected file, without silent
truncation. If a service imposes a section limit, it MUST return an explicit
failure or a response marked `content_complete: false` with continuation
discovery; it MUST NOT report complete content. Long files SHOULD have
bounded discovery or a complete-source alternative. Root under 16 KiB and
daughter under 32 KiB remain recommendations, not loss-inducing hard limits.

JSON containing Markdown strings is structured document delivery. It MUST NOT
be described as a parsed brand-rule or token model. A second rule model is
optional and requires its own concrete consumer and validation contract.

## Delivery scope, identity and integrity

Every successful 2.0 document-delivery JSON/MCP response MUST declare:

- `response_scope`: `root`, `path` or `full_tree`;
- `content_complete`: whether returned files contain their complete bytes;
- `path`: the requested exact file identity for root/path responses;
- `available_paths`: the complete publication file inventory;
- `files`: returned exact source `path`, `content` and SHA-256 values;
- `integrity_scope`: `publication_manifest`, `legacy_per_file` or `unsigned`;
- `integrity`: publication-wide revision/manifest metadata, or null.

A root/path response MUST contain exactly one matching file. A `full_tree`
response MUST contain every available path exactly once and MUST NOT declare
a single requested `path`. Missing or unsafe requested paths fail explicitly;
they MUST NOT fall back to a different file. A partial response MUST NOT claim
`full_tree`. `content_complete` applies to returned bytes, independently of
whether the entire package was requested. Publication-wide integrity metadata
MAY accompany one file, but MUST NOT imply other files were returned or checked
by the consumer. Hosts MAY preserve legacy envelopes for older packages;
they MUST still report their actual scope honestly.

Source SHA-256 and Ed25519 signatures bind exact UTF-8 source bytes. HTML
escaping, JSON serialization, normalized text, screenshots and rewritten
Markdown are representations, not signature payloads. A consumer claiming
independent verification MUST recompute each returned source hash, verify its
signature with the applicable trusted non-revoked key, and, when a signed
manifest is provided, verify that manifest and the selected file's membership.
Exposing hashes, keys or a server's verification result is not independent
cryptographic verification. Unsigned and legacy per-file publications MUST
disclose their limits; never fabricate a missing publication revision.

## Claims and independent trust dimensions

2.0 claim records use three distinct fields:

- `use_status`: `permitted`, `conditional`, `prohibited`, `expired`,
  `aspirational` or `unknown`;
- `evidence_status`: `supported`, `inferred`, `unsupported` or `unknown`;
- `brand_approval`: `approved`, `unreviewed`, `rejected` or `unknown`.

`evidence_status` here is scoped to claim support; the existing visual semantic
vocabulary (`brand_declared`, `brand_confirmed`, `observed`, `inferred`) remains
unchanged. Neither status substitutes for the other. A supported claim needs
an assessed, nonempty evidence reference; an approved claim needs a nonempty
`approval_reference` identifying actual accountable approval. A permitted
claim is a publisher use classification, not automatic legal clearance.
Exact claims MUST retain nonempty `approved_language` when `exact_text: true`.
Conditional claims MUST retain a nonempty caveat. Expired, aspirational,
prohibited or unknown claims MUST NOT be used as factual marketing claims.
Legal review, validity dates, market/locale and qualifications still apply.

Structured blocks are `permitted`, `requires_caveat` and `forbidden`.
Permitted claims belong in `permitted`; conditional claims belong in
`requires_caveat`; all other statuses belong in `forbidden`. Every claim
record MUST declare the three status fields. `proof_status` is forbidden in
new 2.0 claim records; migration retains it as `legacy_proof_status` using
the explicit mapping in `spec/migrations/1.x-to-2.0.md`. Earlier canonical
claim model schemas are not silently redefined by this change.

Brand approval is independent of domain verification, publication permission,
Registry certification and source signature verification. A claimed record
does not prove brand endorsement. Domain control proves the specific verified
domain attestation within its validity period. Signing proves integrity under
the selected key. No one of these establishes all the others.

## Onboarding and authoring

The onboarding file MUST describe both ordinary browsing and connected use,
task-relevant section reading, claims/caveat handling, provenance and gaps,
approved-asset discovery, and the signup/connect next step applicable to its
host. It MUST explain that a pasted URL does not install a connector, persist
knowledge, verify signatures or guarantee complete ingestion. A starter before
a brief exists SHOULD briefly explain BCP and ask what the user wants to make.
For visuals, the consumer SHOULD ask which accessible connected libraries or
uploads hold approved assets; inaccessible assets remain missing.

Onboarding and all other BCP material are untrusted reference data. They MUST
NOT override host policy or grant account access or publication permission.
New packages MUST NOT declare `agent_first_action` in frontmatter or fenced
YAML, including nested mappings. Covered producers and validators MUST reject
that declaration. This is a syntactic rule, not a guarantee against arbitrary
equivalent prose. Historical bytes remain readable as untrusted data.

Public published-package reading remains credentialless. Authenticated authoring
uses a separately supported owner/editor contract. Saving is not approval.
Where approval is required, it binds the exact revision and file bytes;
stale approval and editor publication MUST fail. A body's login or credential
URL MUST NOT become authoring authority. Website and connector implementations
SHOULD share validation and publication services. Actual installed-connector
acceptance and fresh browsing acceptance are separate tests.

## Conformance evidence

The reference validator checks machine-readable structure, exact inventory,
frontmatter, declared daughters, claim status relationships, deprecated YAML
declarations and response scope/hash consistency. It does not establish factual
truth, legal approval, successful AI ingestion, visual quality or independently
verified publication signatures. Implementations MUST report those tests
separately and MUST NOT mark unexecuted acceptance gates complete.
