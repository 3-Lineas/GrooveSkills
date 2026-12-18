---
status: completed
createdAt: 2026-12-18
---

# Spec: Atomic Task Granularity for Fast Executor Models (`v1.35.0`)

## Outcome Hypothesis
By adding `taskGranularity: "standard" | "atomic-fast"` (CLI flag `--task-granularity`, interactive wizard prompt, `.grooveskills/config.json` persistence, `update` preservation/override, conditional `AGENTS.md`/`CLAUDE.md` directive, `_template.md` support, and conditional `groove-harness`/`odd-ai` documentation) with backward-compatible `"standard"` fallback for legacy configs, users can opt into clean-session atomic subtasks tailored for lightweight executor models (`Gemini Helium Medium` / `Hydrogen Medium`), proven by `pnpm check-types && pnpm test && pnpm build` and `node skills/security-audit/scripts/scan-skill-integrity.mjs`.

## Scope
- **In scope**:
  - `TaskGranularity` union type (`"standard" | "atomic-fast"`) in `src/types/harness.types.ts` and wiring through `context.types.ts` and `installer.types.ts`.
  - Strict Valibot parser `parseTaskGranularity` for CLI input and safe legacy config reading.
  - CLI option `--task-granularity <mode>` in `bin/cli.ts` and propagation/preservation/override in `src/main.ts` (`init`, direct install, `update`, interactive, `status`).
  - Interactive prompt `promptTaskGranularity` and resolver `resolveTaskGranularitySelection` in `src/domains/ui/`, wired into `ui-orchestrator.ts`.
  - Status report field and CLI display in `src/domains/ui/render-project-status.ts`.
  - Conditional directive builder `buildAtomicTaskDirective` injected into `buildAgentHarnessBlock` (for `AGENTS.md` and `CLAUDE.md` via `upsertAgentInstructions`) and `buildTaskTemplate` when `"atomic-fast"`.
  - Persistence in `writeProjectConfig` (preserving when omitted, overwriting when explicitly passed on `update`) and detection in `project-detector.ts`.
  - Conditional `atomic-fast` documentation in `skills/groove-harness/SKILL.md` and `skills/odd-ai/SKILL.md`.
  - Unit & integration tests in `src/domains/harness/task-granularity.test.ts` (using repo's native `node:assert` + `tsup` runner, registered in `src/domains/fs/safe-fs.test.ts`).
  - Minor release bump to `v1.35.0` (`package.json`, `build-versions-template.ts`, `harness-version-and-bitacora.test.ts`, `CHANGELOG.md`, `README.md`, ADR in `decisions.md`, and `bitacora/2026-12.md`).
- **Out of scope**:
  - Installing `vitest` (confirmed to keep the repo's native `tsup` + `node:assert` runner).
  - Adding `atomic-fast` prompt changes to `agents/*.md` specialized profiles.
  - Git commit, tag, or npm publish.

## Atomic Subtasks (Lane 2 Execution Plan)
- [x] Subtask 1: Types & Strict Parser (`src/types/harness.types.ts`, `src/domains/harness/parse-task-granularity.ts`)
- [x] Subtask 2: Context, Installer Types & Config Detection (`src/types/context.types.ts`, `src/types/installer.types.ts`, `src/domains/detector/project-detector.ts`)
- [x] Subtask 3: Atomic Directive Builder & Harness Wiring (`src/domains/harness/build-atomic-task-directive.ts`, `build-agent-harness-block.ts`, `upsert-agent-instructions.ts`)
- [x] Subtask 4: Task Template, Harness Installer & Config Writer (`harness-templates.ts`, `install-harness.ts`, `write-project-config.ts`)
- [x] Subtask 5: Install Orchestrator & CLI Flag Wiring (`install-orchestrator.ts`, `src/main.ts`, `bin/cli.ts`)
- [x] Subtask 6: Interactive Prompt, Resolver, UI Orchestrator & Status (`prompt-task-granularity.ts`, `resolve-task-granularity-selection.ts`, `ui-orchestrator.ts`, `render-project-status.ts`)
- [x] Subtask 7: Skill Docs (`skills/groove-harness/SKILL.md`, `skills/odd-ai/SKILL.md`)
- [x] Subtask 8: Automated Tests (`src/domains/harness/task-granularity.test.ts`, `src/domains/fs/safe-fs.test.ts`)
- [x] Subtask 9: Version Bump (`v1.35.0`), Docs, ADR & Self-Sync

## Evidence
- `pnpm check-types && pnpm test && pnpm build`: Exit 0 (all suites including `Task Granularity (standard / atomic-fast)` and `v1.35.0` version checks passed; ESM + DTS build succeeded).
- `node dist/cli.js status --json`: Reported `"taskGranularity": "standard"` on legacy `v1.34.1` config without the field.
- `node dist/cli.js update`: Upgraded harness instructions, `.grooveskills/config.json`, and 27 skills from `v1.34.1` to `v1.35.0`.
- `node skills/security-audit/scripts/scan-skill-integrity.mjs`: 0 findings in modified/created files (6 pre-existing findings in `skills/react-native-architecture/`, `src/domains/audit/`, and `src/domains/fs/`).
- `wc -l`: `parse-task-granularity.ts` (12), `build-atomic-task-directive.ts` (16), `prompt-task-granularity.ts` (27), `resolve-task-granularity-selection.ts` (20), `task-granularity.test.ts` (171), `install-orchestrator.ts` (199).

## Next
- Ready for git commit / tag `v1.35.0` when desired.
