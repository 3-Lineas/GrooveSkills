---
status: completed
lane: 2
created: 2026-12-09
---

# Task: First-Principles Engineering Skill (`v1.31.0`)

## Outcome Hypothesis
> *"By creating the `first-principles-engineering` skill with 4 modular playbooks, registering it in the catalog, detector, and agent profiles, and bumping `@3lineas/grooveskills` to `v1.31.0`, AI agents will have structured, verifiable protocols for extreme performance, radical simplification, bug-history property-based testing, and invariant/counterexample verification, proven by `pnpm check-types && pnpm test && pnpm build` and `node skills/security-audit/scripts/scan-skill-integrity.mjs` passing with exit code 0."*

## Checklist
- [x] Create `skills/first-principles-engineering/SKILL.md` and 4 `references/` playbooks
- [x] Register `first-principles-engineering` in `skill-catalog.ts`, `project-detector.ts`, and `agent-profile-catalog.ts`
- [x] Add cross-references in `world-class-engineering/SKILL.md` and `testing-vitest/SKILL.md`
- [x] Bump version to `1.31.0` across `package.json`, `build-versions-template.ts`, `harness-version-and-bitacora.test.ts`, `README.md`, and `CHANGELOG.md`
- [x] Run `pnpm check-types && pnpm test && pnpm build`, detector/harness tests, and `scan-skill-integrity.mjs`
- [x] Update `decisions.md`, `2026-12.md` bitacora, and create `walkthrough.md`

## Evidence
- `pnpm check-types && pnpm test && pnpm build`: Exit 0 (all typechecks, unit/integration/version/profile tests, and ESM/DTS builds passed).
- `node skills/security-audit/scripts/scan-skill-integrity.mjs`: 0 findings in `skills/first-principles-engineering/` and modified skill files (5 pre-existing alerts in `src/domains/audit/` and `src/domains/fs/`).

## Next
- Ready for git commit/tag `v1.31.0` when desired.
