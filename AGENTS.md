# Brand Context Protocol (`spec`)

Normative open specification for Brand Context Protocol (`SPEC.md`, current `v2.0.1`), versioned JSON schemas (`schema/2.0/`), reference validator (`validator/`), RFC 0018 deterministic-revision schemas and signing vectors (`tests/fixtures/revisions/`, `tests/vectors/`), and reference examples (`examples/acme-corp/`).
Read `README.md`, `GOVERNANCE.md`, and `CONTRIBUTING.md` before editing.

## Branch Flow (`main`-first)
- Branch from `origin/main` and open a PR to `main` (one branch per change; never push directly to `main`).

## Boundaries
- **Preserve frozen releases & historical bytes:** Never rewrite historical versions (`spec/versions/1.1.1.md`), `1.x` contracts, or migration fixtures (`spec/migrations/1.x-to-2.0.md`).
- **Cross-repo schema & spec parity:** Keep `schema/2.0/*.json` byte-identical (`sha256`) with `Brand-Context-Protocol/website` (`public/schema/2.0/*.json`). Any edit to published `SPEC.md` requires either a version bump or an approved same-version editorial correction allowlisted in `website/scripts/same-version-corrections.json`.
- **Vendor neutrality & security:** Keep the public standard vendor-neutral (CC BY 4.0 specification text, MIT schemas and code). Never commit secrets, private endpoints, or internal company operational details.

## Verification (Serial Only)
Run validation checks one command at a time from the repo root:

```bash
node --test --test-concurrency=1 tests/bcp-2.test.cjs
npm run validate:reference
bash scripts/test-revision-extension.sh
```
