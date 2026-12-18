## Summary
- Airtable Ticket: `#`
- Risk Tier:
  - [ ] **Tier 0** — Internal non-normative guides and docs (`AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`)
  - [x] **Tier 3** — Normative `SPEC.md`, schemas, validator, examples, conformance tests, governance, licenses, or CI (requires `@Bruiserhq` approval)

## 3-Line Human Brief (Required)
1. **What changed:**
2. **Why it is safe / rollback path:**
3. **Human Yes/No ask:**

## Verification
- [ ] `node --test --test-concurrency=1 tests/bcp-2.test.cjs`
- [ ] `npm run validate:reference`
- [ ] `bash scripts/test-revision-extension.sh`
