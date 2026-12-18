---
status: completed
createdAt: 2026-12-18
---

# Task: Two-Tier Daily & Monthly Task Compaction (`v1.34.0`)

## Outcome Hypothesis
By adding the Two-Tier Task Compaction Rule (`YY-MM-DD.md` for previous days in the current month and `YY-MM.md` for previous months) across `buildAgentHarnessBlock`, `groove-harness`, `odd-ai`, and `agents/*.md`, implementing `compactPreviousTasks()` inside `installHarness()`, compacting `.grooveskills/memory/tasks/`, and bumping to `v1.34.0`, `pnpm check-types && pnpm test && pnpm build` and `node skills/security-audit/scripts/scan-skill-integrity.mjs` will pass cleanly.

## Scope
- In scope:
  - Update `src/domains/harness/build-agent-harness-block.ts`, `skills/groove-harness/SKILL.md`, `skills/odd-ai/SKILL.md` (plus `.grooveskills/skills/` and `.agents/skills/` copies), and all 6 `agents/*.md` profiles.
  - Add `CompactedTasksGroupResult` in `src/types/harness.types.ts`, `compactPreviousTasks()` in `src/domains/harness/compact-previous-tasks.ts`, and wire into `src/domains/harness/install-harness.ts`.
  - Add tests in `src/domains/harness/compact-previous-tasks.test.ts`, register in `src/domains/fs/safe-fs.test.ts`, and update `src/domains/harness/harness-version-and-bitacora.test.ts`.
  - Bump version to `1.34.0` across `package.json`, `build-versions-template.ts`, `harness-version-and-bitacora.test.ts`, `README.md`, and `CHANGELOG.md`.
  - Compact historical `.grooveskills/memory/tasks/` files (`26-11.md`, `26-12-09.md`, `26-12-11.md`) and update `AGENTS.md`, `.grooveskills/memory/decisions.md`, and `.grooveskills/bitacora/2026-12.md`.
- Out of scope:
  - Git commit, tag, or npm publish.

## Checklist
- [x] Update `buildAgentHarnessBlock`, `groove-harness`, `odd-ai`, and `agents/*.md`
- [x] Implement `compactPreviousTasks` and wire into `installHarness`
- [x] Add unit tests and update harness version/bitacora assertions
- [x] Bump version to `1.34.0` (`package.json`, `build-versions-template.ts`, `README.md`, `CHANGELOG.md`)
- [x] Compact repo `.grooveskills/memory/tasks/` and sync `AGENTS.md`, `decisions.md`, `bitacora/2026-12.md`
- [x] Run `pnpm check-types && pnpm test && pnpm build` and `node skills/security-audit/scripts/scan-skill-integrity.mjs`

## Evidence
- `pnpm check-types && pnpm test && pnpm build`: Exit 0 (all test suites including `18. Test compactPreviousTasks` and `v1.34.0` version assertions passed; ESM + DTS build succeeded).
- `node dist/cli.js update`: Compacted `.grooveskills/memory/tasks/` from 31 files down to 6 files (`00-onboarding.md`, `_template.md`, `26-11.md`, `26-12-09.md`, `26-12-11.md`, `26-12-18-daily-monthly-task-compaction.md`) and updated `AGENTS.md` + `config.json` to `v1.34.0`.
- `node skills/security-audit/scripts/scan-skill-integrity.mjs`: 0 findings in modified/created files (6 pre-existing alerts in `skills/react-native-architecture/`, `src/domains/audit/`, and `src/domains/fs/`).
- `wc -l`: `compact-previous-tasks.ts` (163), `parse-task-entry.ts` (65), `compact-previous-tasks.test.ts` (87).

## Next
- Ready for git commit / tag `v1.34.0` when desired.
