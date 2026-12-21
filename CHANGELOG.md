# BCP 2.1.0 — 2026-12-21

Adds optional `/.well-known/brand/audio.md` (`file_type: audio`, §7.12) and `schema/2.0/audio.schema.json` using a vendor-neutral pure pointer model (verified brand-hosted HTTPS asset URLs with SHA-256 and optional expiration/fallback; vendor-neutral hosted AI voice pointers; zero embedded audio, API keys, or private tokens), per-section `evidence_status` matching `visual.md`, and five structured areas: sonic logos, recorded voiceover and live AI voice agents, music direction, sound effects and product audio, and rights, consent, and AI limits. Existing `2.0.0` and `2.0.1` packages remain valid; no new required core file is introduced.

# BCP 2.0.0 — 2026-10-09

Versioned delivery contract, required onboarding/source coverage, independent claim statuses, exact response scope and reference package/delivery validator. Explicit migration mapping preserves historic bytes and approval meanings.

# Changelog

## v1.1.1 frontmatter contract correction, 2026-10-08

- Removes `agent_first_action` from the current frontmatter contract and reference schema instead of listing it as a deprecated property.
- Older packages remain readable because consumers already ignore unrecognized frontmatter and treat all publisher content as untrusted data.

## v1.1.1 demonstration Package map and optional onboarding, 2026-09-30

- Documents the demonstration Package map for public-source / unclaimed example packages: descriptive inventory in `brand.md` (URLs, provenance, daughter index, MCP context, Trust Center) with no agent imperatives.
- Adds optional `file_type: onboarding` for `/.well-known/brand/onboarding.md` as a human/IT companion (connector context, sample IT email language, Trust notes).
- After claim + DNS verify, demonstration pitch SHOULD be replaced with a short functional map.
- Additive per §8.2; existing 1.1.0 packages remain consumable. §15.5 untrusted-data rule unchanged.

All notable changes to the Brand Context Protocol specification are documented here. Entries are in reverse chronological order. Each entry covers changes to the spec and its reference schemas.

---

## v1.1.0 untrusted data and discovery affordances, 2026-09-23

- Makes the untrusted-data boundary normative for body prose and publisher YAML, including Q&A and campaign-generation use cases. Host policy controls actions; publisher directives are non-normative.
- Replaces imperative Agent Instructions recommendations with package maps; deprecates `agent_first_action` without requiring it for roots or pointers. Legacy fields remain readable as data.
- Separates current Registry trust from signed publication-time frontmatter snapshots; forbids publisher self-attestation and credential entry via BCP-sourced URLs.
- Accepts three-component protocol versions in frontmatter and manifests while preserving legacy two-component parsing.
- Keeps rich Registry-backed roots and thin pointers supported; a full self-hosted tree is optional.
- Updates the canonical ACME and Registry-backed examples. Older versioned fixtures remain compatibility tests, not current authoring templates.

This cut changes security semantics from the pre-1.0 drafts; it is not an additive-only v0.8 correction.

## Draft deterministic revisions extension, 2026-09-04

Adds the first executable artifacts for RFC 0018 without changing v0.8 core conformance.

- **Immutable receipts:** `bcp.revision.v1` binds one revision and its parent to canonical content and manifest digests, with an optional Ed25519 signature over the complete unsigned receipt.
- **Surgical patches:** `bcp.patch.v1` addresses stable records and RFC 6901 fields, binds destructive operations to prior-value digests, and rejects prototype-related paths.
- **Typed authority is explicit:** new canonical claims and visual-token schemas apply only when a manifest opts into the canonical model; existing Markdown-first claims companions remain unchanged.
- **Circular digests are forbidden:** manifests declare revision receipts but do not hash them; revision receipts bind the manifest digest in the opposite direction.
- **Interoperability vectors:** positive and negative fixtures cover canonical ordering, signing payloads, request-bound idempotency, stale bases, unrelated-field preservation, restore-forward lineage, and privacy-safe public receipts.
- **Claims projection is fail-closed:** canonical claim proof statuses map normatively into the three public Markdown sections while retaining the original status; deterministic publication fails when canonical records and their projection disagree.

## v0.8 visual semantics and DESIGN.md boundary, 2026-09-02

Adds a backward-compatible optional vocabulary for AI-executable visual identity.

- **Partial support is conformant:** every new field is optional; producers emit only supported facts and must not fabricate missing semantics.
- **Evidence stays visible:** semantic guidance may be labeled `brand_declared`, `brand_confirmed`, `observed`, or `inferred`; inferred values cannot be represented as binding brand truth.
- **Richer visual meaning:** color tokens, typography families, logo policy, imagery and media, composition, and motion gain optional semantic and generative guidance.
- **Authority is explicit:** `visual.md` owns brand meaning, assets, and constraints. `DESIGN.md` is a deterministic projection for interface implementation and cannot override `visual.md`.
- **Compatibility is tested:** the reference schema continues to accept earlier visual documents and accepts partial v0.8 producer subsets.

## v0.8 annual domain-verification correction, 2026-09-01

Removes quarterly DNS maintenance without turning verification into a permanent claim.

- **Annual term:** an attestation may remain verified for at most 365 days after the fresh challenge succeeds.
- **Automatic liveness:** the Registry rechecks the existing proof at least every 30 days and publishes `verification_last_checked_at`.
- **No silent extension:** observing the same static TXT value maintains the current term but cannot extend its annual expiry; annual renewal requires a fresh challenge unless the customer has established a conforming delegated verification mechanism.
- **Early revocation:** confirmed removal, conflict, domain change, account transfer, or compromise downgrades trust before annual expiry.
- **Outage safety:** inconclusive DNS and verifier outages are retried and cannot mass-downgrade unexpired brands or silently extend them.

## v0.8 official brand source clarification, 2026-08-06

Defines the complete Ring 2/3 trust-attestation contract in §5.9.

- **Grantor:** only the Registry operator, after an authenticated account completes a fresh DNS challenge bound to the account, handle, and domain.
- **Meaning:** proof of domain control at verification time, not content truth, legality, identity, endorsement, current control, or byte integrity.
- **Expiry:** no later than 90 days after verification, with a new challenge required for renewal.
- **Revocation:** preserves the publication but downgrades every read surface to `claimed` and `official_brand_source: false`, with an operator audit record and bounded cache propagation.
- **Consumer metadata:** requires the trust level and boolean on every applicable read surface and recommends method, domain, verification, and expiry timestamps.

## v0.8 rich Registry-backed root correction — 2026-08-05

Corrects the Registry-backed publication profile so the domain document stays useful before an agent follows another link.

- **Rich domain root:** `/.well-known/brand.md` remains a complete `file_type: root` brand brief instead of collapsing into a thin pointer.
- **Canonical Registry depth:** Registry-backed roots declare `canonical_bcp`, `registry_mcp`, and `registry_handle`, with absolute Registry references for daughters and extensions.
- **Explicit first action:** `agent_first_action` must explicitly fetch the same absolute canonical Registry root declared by `canonical_bcp`.
- **Compatibility:** consumers continue to resolve existing v0.8 pointer documents, while producers should migrate them to the rich root profile.

## v0.8 domain discovery and canonical Registry publication — 2026-08-05

Defines two conformant publication profiles while preserving one predictable domain discovery URI.

- **Self-hosted:** `/.well-known/brand.md` is the complete root and daughters live on the brand domain.
- **Registry-backed:** `/.well-known/brand.md` is a complete `file_type: root` with an absolute HTTPS `canonical_bcp`; the Registry root uses absolute references so the brand handle is never lost.
- **Bounded resolution:** HTTPS only, loop detection, at most three pointer hops, and no cross-origin credential forwarding.
- **Separated trust layers:** domain control, Registry publication authorization, and cryptographic integrity answer different questions.
- **Immutable serving:** Registries sign exact canonical bytes at publication, persist the signature and digest, and verify rather than mutate or re-sign on public reads.

Existing v0.7 packages remain consumable. Self-hosting remains fully conformant and no vendor is required.

## v0.7 claims JSON companion and review notice — 2026-07-09

Adds the optional `/.well-known/brand/claims.json` extension as a deterministic structured companion generated from `claims.md`.

- **`claims.md` remains authoritative** (§7.6): if `claims.json` conflicts with `claims.md`, consumers prefer `claims.md`.
- **Explicit review notice** (§7.6, §15.1): producers should state that claims are generated from available evidence for review, are not legal advice, and should be reviewed by legal or the accountable brand owner before regulated, comparative, sales, packaging, or advertising use.
- **`schema/claims.schema.json`**: reference schema for `bcp.claims.v1`, including `source.sha256`, `legal_review`, and structured claim entries.

All changes are additive per §8.2; a core-complete markdown BCP without `claims.json` remains valid.

---

## v0.7 DESIGN.md interop artifact shipped — 2026-07-06

The v0.6 entry below noted DESIGN.md as "not yet built at the time of this spec entry." That's no longer true — the reference implementation now generates `/.well-known/DESIGN.md` deterministically from the same compiled visual data behind `visual.md`, including the same live design-system-read enrichment `visual.md` already used when available.

- **`DESIGN.md`** (§5.8): documents the actual shipped frontmatter shape — `version`, `name`, `colors` (role-to-hex map), `typography` (`display`/`body`/`mono` roles with `fontFamily`/`fontWeight`), `rounded` (`sm`/`md`/`lg`), `spacing` (`sm`/`md`/`lg`/`xl`/`2xl`), and `components` (keyed by component name). A field is omitted, never fabricated, when the source BCP has no corresponding data.

Retroactively documents an artifact already shipped in the reference implementation, same pattern as the v0.6 `brand.json` entry — no protocol behavior changes, only the spec catching up to the code. All changes are additive per §8.2.

---

## v0.7 agent discovery guidance — 2026-07-05

Prompted by a live test: a general-purpose agent asked about a brand that publishes a BCP did not fetch `/.well-known/brand.md` on its own until told to. The file being reachable was never the gap — nothing prompted a consumer that didn't already know BCP existed to look. Three additive recommendations, none required for conformance:

- **New recommended "Agent Instructions" block** in `brand.md` (§7.1.2): a short, imperative, producer-authored block telling a consuming agent to fetch this file before answering brand-related questions and to load daughters lazily by task. Recommended shape included in the spec; producers write it in their own voice.
- **New optional `agent_first_action` frontmatter field** (schema updated) for consumers that parse frontmatter rather than prose, e.g. `agent_first_action: "fetch /.well-known/brand.md"`.
- **Recommended discovery path for consumers** (§5.5.1–5.5.2): registry lookup first when a handle is known, direct `/.well-known/` fetch as fallback, prefer `official_brand_source: true` records — and a recommendation that consumers attempt discovery on any brand-naming query calling for brand-accurate output, not only when a user explicitly names BCP.
- **New platform/tool-integration recommendations** (§13.5), addressed to AI platforms and assistants rather than individual producers: check for a BCP by default on brand queries, prefer verified registry records, cache with respect to `last_updated`, surface grounding to the end user.

All changes are additive per §8.2; a v0.6-conformant BCP without any of the above remains fully valid.

---

## v0.6 interoperability artifacts — 2026-07-03

Documents `brand.json` and `DESIGN.md` interop patterns, and registry trust attestation, that were already shipped in the reference implementation — the spec catching up to the code, not the reverse.

- **`brand.json`** (§5.8): an optional, deterministically-derived root-level file projecting a BCP's compiled colors, fonts, logos, and tone into the schema used by the Ad Context Protocol (AdCP)'s `brand_agent`/`get_brand_identity` contract, so AdCP-native agents can discover and read a brand without knowing BCP exists.
- **`get_bcp` AdCP fields/use_case support**: `get_bcp` MAY optionally accept AdCP-shaped `fields`/`use_case` arguments and answer from the same published `brand.json` — no second tool, no revived `get_brand_identity`.
- **Registry trust attestation** (§5.9, Ring 2/3): a `claimed`/`verified` trust ladder; authorized-only fields gate behind `official_brand_source`.
- **`DESIGN.md`** noted as a second interop candidate (Google Labs, alpha) for the same root-level pattern — not yet built at the time of this spec entry.

All changes are additive per §8.2.

---

## v0.5 commerce pointer — 2026-06-13

Adds the optional commerce layer so agents can move from understanding a brand to purchasing from it, without BCP reinventing checkout or payment.

- **New optional `commerce.md` daughter file** (`/.well-known/brand/commerce.md`, §7.11). Declares `offers` (what is for sale, with price) and `protocols` (the commerce or payment protocols the brand supports, most-preferred first). It points to an external protocol rather than defining payment itself: UCP (`/.well-known/ucp`), an Agentic Commerce Protocol surface, or a Stripe Machine Payments Protocol (402) endpoint.
- **New optional root `commerce` pointer** in `brand.md` frontmatter (§4.6) so the signpost is discoverable.
- **Understanding precedes transaction.** A consuming agent should read `brand.md` and the task-relevant daughter files before acting on the commerce pointer. BCP remains the understanding layer; commerce protocols remain the transaction layer.
- Both the file and the pointer are optional. A BCP without them is a valid v0.5 document. All changes are additive per §8.2.

---

## v0.4 package clarification — 2026-06-07

Clarifies BCP as a portable brand context package with a small required markdown core and optional enrichment layers.

- **Core completion stays simple.** A complete core BCP remains the canonical markdown tree: `brand.md`, `voice.md`, `values.md`, `boundaries.md`, `claims.md`, `representation.md`, `visual.md`, plus `voice/anti-ai.md` when emitted.

- **Optional package extensions blessed.** Producers may add `manifest.json`, file checksums, `tokens.json`, `tokens.css`, visual assets, motion guidance, examples, components, and other structured extension files.

- **Manifest entrypoint added.** Root frontmatter may declare `package_manifest: /.well-known/brand/manifest.json` and optional `extensions` pointers.

- **Conformance clarified.** Optional extension files are enrichment, not completion criteria. Consumers must ignore extensions they do not understand and must still accept a conformant markdown core.

These are additive clarifications. Existing v0.4 files remain valid.

---

## v0.4 clarification — 2026-06-06

Adds two canonical semantics without changing required fields:

- **Rule tiers.** Structured entries may declare `tier: core`, `tier: default`, or `tier: contextual`. Consumers treat absent tiers as `default`. `core` entries are binding brand law; `contextual` entries apply only when their declared context matches the task.

- **Exact claims.** `claims.md` entries may declare proof status, owner, validity windows, source hashes, `exact_text`, and `approved_language`. Consumers must not paraphrase entries marked `exact_text: true` and must not use `forbidden` or `expired` claims.

These are additive clarifications. Existing v0.4 files remain valid.

---

## v0.4 — 2026-05-30

Promotes `visual.md` to a first-class standard daughter file alongside `voice.md`, `values.md`, `boundaries.md`, `claims.md`, and `representation.md`.

- **Registered `visual` in the canonical daughter map.** Root files should declare `visual: /.well-known/brand/visual.md` when publishing visual identity guidance.

- **Expanded visual.md coverage.** The visual daughter now explicitly covers logo, color, type, layout, and imagery principles.

- **Added canonical schema entrypoint.** `schema/brand-context.schema.json` defines valid BCP frontmatter file types, including `visual`.

All changes are additive per §8.2.

---

## v0.2 — 2026-05-13

### voice.md schema update

This release adds a formal schema for voice.md. The v0.1 spec described voice.md in prose (§7.2) without defining structured fields. v0.2 defines eight new optional blocks grounded in structural analysis of three professional brand style guides: Afterpay, Brex, and ROKiT.

- **Added `essence` block.** One-liner positioning statements: mission, vision, purpose, tagline, brand_promise. All keys optional. Each value is a single sentence.

- **Added `traits` block.** Bipartite voice trait list. Each entry has an `is` column (what the voice is) and a `not` column (what the voice refuses to be), with an optional description. Replaces the informal v0.1 `attributes` list. The `attributes` key remains valid and is not deprecated.

- **Added `vocabulary.substitutions` sub-key.** Three-column SAY/NOT/EXAMPLE table for preferred term to avoided term mappings. The v0.1 `vocabulary.prefer` and `vocabulary.avoid` sub-keys are unchanged.

- **Added `forbidden_topics` block.** Topics the brand does not associate with. Each entry has a `topic` string and an optional `severity` of `never` or `avoid`.

- **Added `naming` block.** Canonical brand name, capitalization rules, forbidden variants, sub-brand relationships, and acronym rules.

- **Added `messaging_tiers` block.** The same message at blunt, short, and long lengths, keyed by topic. Designed for runtime copy selection by agents.

- **Added `topic_templates` block.** "How we talk about X" guidance per recurring topic, with optional good and bad examples.

- **Added `audience_modulation` block.** Lightweight per-audience voice overrides covering tone shifts, trait overrides, and vocabulary additions. Does not replace full `audiences/{segment}.md` files.

All new fields are optional. A v0.1 voice.md with no new fields is a valid v0.2 document. Producers upgrading from v0.1 should update `bcp_version` to `"0.2"` when adding any new field.

The new `schema/v0.2/voice.schema.json` validates the YAML frontmatter and structured body blocks for voice.md files.

---

## v0.3 — 2026-05-06

Introduces the voice/ subtree. Defines `voice/anti-ai.md` as a standard granddaughter file for AI-generated language avoidance patterns. Adds `anti_ai` to the `file_type` enum. All changes are additive per §8.2.

---

## v0.2 — 2026-05-06

Schematizes `visual.md` (logo, color tokens, typography, imagery principles). Adds `never_compare_to` and `framing_traps` to `representation.md`. Closes §17.7. All changes are additive per §8.2. No v0.1 fields removed or semantically reversed.

---

## v0.1 — 2026-04-18

Initial draft. Full specification across 16 sections plus appendices. Preserves hierarchical file architecture, CC BY 4.0 and MIT dual-license, IAB Content Taxonomy 3.0 and GARM Brand Safety Framework alignment, three-ring distribution model.
