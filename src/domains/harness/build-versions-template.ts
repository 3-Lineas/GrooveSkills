export function buildVersionsTemplate(): string {
  return `# GrooveSkills Version History & Recent Release Notes

This document provides a concise, structured changelog of recent GrooveSkills releases so developers and AI agents can review architectural changes, newly enforced rules, and available capabilities.

---

## [v1.36.0]
- **Rust + Tauri v2 Agent, Skills & Strict \`@tanstack/react-virtual\` Lists**: Added \`agents/rust-tauri.md\` (\`Rust-Tauri\`), \`tauri-architecture\` and \`tauri-react-ui\` skills with deep references, Tauri v2 stack auto-detection/onboarding (\`src-tauri/Cargo.toml\`, \`tauri.conf.json\`, \`@tauri-apps/api\`), mutual exclusion with \`react-create-page\`/\`nextjs-architecture\`, and enforced \`@tanstack/react-virtual\` (\`useVirtualizer\`) as a strict mandatory rule for lists across React skills.

---

## [v1.35.0]
- **Atomic Task Granularity for Fast Executor Models (\`--task-granularity\`)**: Added optional \`taskGranularity: "standard" | "atomic-fast"\` setting (CLI flag, interactive wizard prompt, \`.grooveskills/config.json\` persistence, \`update\` preservation/override, and \`status\` output) that injects clean-session atomic subtask directives into \`AGENTS.md\`, \`CLAUDE.md\`, \`_template.md\`, \`groove-harness\`, and \`odd-ai\` when enabled.

---

## [v1.34.1]
- **Fix \`groove-harness/SKILL.md\` YAML Frontmatter**: Restored clean YAML frontmatter delimiters (\`---\`) in \`skills/groove-harness/SKILL.md\` so IDE skill loaders parse \`groove-harness\` cleanly.

---

## [v1.34.0]
- **Two-Tier Daily & Monthly Task Compaction**: Added mandatory Task Compaction Rule across \`buildAgentHarnessBlock\`, \`groove-harness\`, \`odd-ai\`, and all specialized agent profiles (\`YY-MM-DD.md\` for previous days in the current month, \`YY-MM.md\` for previous months, preserving \`## Carry-Over (Pending)\` for unfinished tasks and deleting compacted source files), plus automatic \`compactPreviousTasks()\` execution inside \`installHarness()\`.

---

## [v1.33.0]
- **React Native (NativeWind) & Rust GPUI Skills + Agent Profiles**: Added \`react-native-architecture\`, \`react-native-nativewind\`, \`gpui-architecture\`, and \`gpui-ui-layout\` skills under \`Frameworks & UI\`, upgraded \`agents/react-native.md\` with NativeWind v4+ as primary styling standard, added \`agents/rust-gpui.md\` (\`Rust-GPUI\`), added \`Cargo.toml\` \`gpui\` auto-detection + Cargo onboarding, and excluded web-only skills on native-only React Native repos.

---

## [v1.32.0]
- **No HTML \`<table>\` for Listing Items — Compact Grid Item Rows**: Added universal UI rule across \`frontend-design\`, \`nextjs-architecture\`, \`react-core\`, and \`best-practices\` banning HTML \`<table>\` for entity lists in favor of \`<div>\`/\`View\` CSS Grid \`ItemGroup\`/\`Item\` rows (\`<= 3\` columns, \`<= 2\` rows, minimal padding).

---

## [v1.31.2]
- **Paginated Grouped Skills Selector & Clean Labels**: Replaced non-paginated \`groupMultiselect\` with a viewport-paginated \`GroupMultiSelectPrompt\` (\`@clack/core\`), eliminating terminal ghosting/duplication, adding a clear \`❯\` cursor indicator, and removing all gray parenthesized \`hint\` text.

---

## [v1.31.1]
- **Preselect New Suggested Skills on Existing Projects**: Updated \`promptSkills\` to merge \`installedSkillIds\` and \`suggestedSkillIds\` so newly added default/stack-suggested skills appear preselected alongside already-installed skills.

---

## [v1.31.0]
- **First-Principles Engineering Skill (\`first-principles-engineering\`)**: Added a new \`Core & Methodology\` skill (auto-selected by default and included in all agent profiles) with 4 modular playbooks: extreme performance redesigns (100x), radical codebase simplification, bug-history property-based testing, and implicit invariant proofs/counterexamples.

---

## [v1.30.1]
- **Strict English & Concise Agent Responses**: Enforced that all agent chat replies must be in English and concise (exceptions: end-user UI copy in project code and daily bitacora), and removed non-English onboarding/update prompts.

---

## [v1.30.0]
- **English-First Policy & Concise Output Protocol**: Enforced English-only technical artifacts, code, plans, walkthroughs, and internal docs (exceptions: user communication and daily bitacora), plus the Concise Output & Artifacts Protocol in \`AGENTS.md\`/\`CLAUDE.md\`.
- **Dual Language Selection (User + Bitacora)**: Added \`bitacoraLanguage\` prompt on install/update (user language vs English, auto-skipped if user language is \`en\`), persisted in \`.grooveskills/config.json\`.

---

## [v1.29.0]
- **Mobile Agent Profiles (\`React-Native\`, \`Flutter\`)**: Added \`react-native\` (Expo Router, TypeScript, Valibot, optional NativeWind, Zustand & \`@3lineas/groovepack\`) and \`flutter\` (Dart 3.x, Riverpod, GoRouter, optional Flutter UI & explicit custom color palette without Material shaders) to \`AGENT_PROFILE_CATALOG\` with automatic stack detection.

---

## [v1.34.1]
- **Fix \`groove-harness/SKILL.md\` YAML Frontmatter**: Restored clean YAML frontmatter delimiters (\`---\`) in \`skills/groove-harness/SKILL.md\` so IDE skill loaders parse \`groove-harness\` cleanly.

---

## [v1.34.0]
- **Two-Tier Daily & Monthly Task Compaction**: Added mandatory Task Compaction Rule across \`buildAgentHarnessBlock\`, \`groove-harness\`, \`odd-ai\`, and all specialized agent profiles (\`YY-MM-DD.md\` for previous days in the current month, \`YY-MM.md\` for previous months, preserving \`## Carry-Over (Pending)\` for unfinished tasks and deleting compacted source files), plus automatic \`compactPreviousTasks()\` execution inside \`installHarness()\`.

---

## [v1.33.0]
- **React Native (NativeWind) & Rust GPUI Skills + Agent Profiles**: Added \`react-native-architecture\`, \`react-native-nativewind\`, \`gpui-architecture\`, and \`gpui-ui-layout\` skills under \`Frameworks & UI\`, upgraded \`agents/react-native.md\` with NativeWind v4+ as primary styling standard, added \`agents/rust-gpui.md\` (\`Rust-GPUI\`), added \`Cargo.toml\` \`gpui\` auto-detection + Cargo onboarding, and excluded web-only skills on native-only React Native repos.

---

## [v1.32.0]
- **No HTML \`<table>\` for Listing Items — Compact Grid Item Rows**: Added universal UI rule across \`frontend-design\`, \`nextjs-architecture\`, \`react-core\`, and \`best-practices\` banning HTML \`<table>\` for entity lists in favor of \`<div>\`/\`View\` CSS Grid \`ItemGroup\`/\`Item\` rows (\`<= 3\` columns, \`<= 2\` rows, minimal padding).

---

## [v1.31.2]
- **Paginated Grouped Skills Selector & Clean Labels**: Replaced non-paginated \`groupMultiselect\` with a viewport-paginated \`GroupMultiSelectPrompt\` (\`@clack/core\`), eliminating terminal ghosting/duplication, adding a clear \`❯\` cursor indicator, and removing all gray parenthesized \`hint\` text.

---

## [v1.31.1]
- **Preselect New Suggested Skills on Existing Projects**: Updated \`promptSkills\` to merge \`installedSkillIds\` and \`suggestedSkillIds\` so newly added default/stack-suggested skills appear preselected alongside already-installed skills.

---

## [v1.31.0]
- **First-Principles Engineering Skill (\`first-principles-engineering\`)**: Added a new \`Core & Methodology\` skill (auto-selected by default and included in all agent profiles) with 4 modular playbooks: extreme performance redesigns (100x), radical codebase simplification, bug-history property-based testing, and implicit invariant proofs/counterexamples.

---

## [v1.30.1]
- **Strict English & Concise Agent Responses**: Enforced that all agent chat replies must be in English and concise (exceptions: end-user UI copy in project code and daily bitacora), and removed non-English onboarding/update prompts.

---

## [v1.30.0]
- **English-First Policy & Concise Output Protocol**: Enforced English-only technical artifacts, code, plans, walkthroughs, and internal docs (exceptions: user communication and daily bitacora), plus the Concise Output & Artifacts Protocol in \`AGENTS.md\`/\`CLAUDE.md\`.
- **Dual Language Selection (User + Bitacora)**: Added \`bitacoraLanguage\` prompt on install/update (user language vs English, auto-skipped if user language is \`en\`), persisted in \`.grooveskills/config.json\`.

---

## [v1.29.0]
- **Mobile Specialized Agent Profiles (\`React-Native\`, \`Flutter\`)**: Added \`agents/react-native.md\` (Expo / Expo Router, TypeScript, Valibot, optional recommended NativeWind, Zustand & \`@3lineas/groovepack\`) and \`agents/flutter.md\` (Dart 3.x, Riverpod \`Notifier\`/\`AsyncNotifier\`, GoRouter, optional recommended Flutter UI, and explicit custom color palette without Material Design \`ColorScheme.fromSeed\` / tonal shaders), with automatic project detection in \`project-detector.ts\`.

---

## [v1.27.1]
- **Strict \`useEffect\` Prohibition & Inline Derived State**: Added Golden Rule #11 in \`best-practices\`, Golden Rule #8 + Before/After \`const\` derived-state example in \`react-core\`, and reinforced \`react-advanced\` and \`react-create-page\` to strictly forbid \`useEffect\` by default (deriving state inline with \`const\`, running logic in event handlers, and reserving \`useEffect\` solely as a last resort for external systems).

---

## [v1.27.0]
- **Modern Web Guidance (\`modern-web-guidance\`)**: Added Google Chrome's \`modern-web-guidance\` skill under \`Frameworks & UI\` combining the live \`pnpx modern-web-guidance@latest\` catalog (200+ Baseline-verified HTML, CSS, CWV, and client JS guides) with 2 offline local references (\`modern-web-primitives-and-baseline.md\`, \`grooveskills-web-adaptation.md\`) enforcing zero \`as any\`, SSR guards, and \`useId()\`.
- **Web Auto-Detection & Cross-References**: Auto-suggests \`modern-web-guidance\` for web frontend dependencies (\`react\`, \`next\`, \`vinext\`, \`vue\`, \`svelte\`, \`astro\`, \`tailwindcss\`, \`vite\`) and adds concise cross-references in \`frontend-design\` and \`react-core\`.

---

## [v1.26.0]
- **Dart & Flutter Skills Suite (\`dart-clean\`, \`dart-testing\`, \`flutter-architecture\`, \`flutter-ui-layout\`)**: Added 4 cohesive skills with deep \`references/\` consolidating Google's official \`dart-lang/skills\` and \`flutter/agent-plugins\` patterns with GrooveSkills rules: strict \`dart analyze\`, \`sealed\` ADTs, \`extension type const\`, Primary Constructors, \`package:checks\`, Riverpod (\`Notifier\`/\`AsyncNotifier\`) with pure atomic Actions, \`go_router\`, \`l10n\`, adaptive layouts, and WCAG \`Semantics\`.
- **Dart & Flutter Stack Detection & Onboarding**: Extended \`detect-dependencies.ts\`, \`detect-dart-onboarding.ts\`, and \`scan-project-onboarding.ts\` to auto-detect \`pubspec.yaml\` (\`dart\` and \`flutter\`), \`lib/\` source directories, and \`dart\` / \`flutter\` CLI commands.

---

## [v1.25.0]
- **Go 1.27 Skills Suite (\`go-clean\`, \`go-concurrency-safety\`, \`go-testing\`)**: Added 3 Go 1.27 skills under \`Languages & Testing\` covering atomic actions (1 DB query/file), generic \`Pipeline\`, \`encoding/json/v2\`, \`uuid.NewV7()\`, \`errors.AsType[*AppError]\`, \`log/slog\`, \`errgroup\` + \`SetLimit\`, goroutine leak profiling, and 4-tier testing (\`t.Context()\`, \`b.Loop()\`, \`-race\` + \`goleak\`).
- **Wails v3 Desktop Architecture (\`wails-architecture\`)**: Added unified \`wails-architecture\` skill under \`Frameworks & UI\` (mutually exclusive with \`react-create-page\`) enforcing pure Wails v3 APIs, thin Go bound services, IPC error sanitization, \`@wailsio/runtime\` events, and the GroovePack frontend bridge.
- **Go & Wails v3 Stack Detection & Onboarding**: Extended \`detect-dependencies.ts\`, \`project-detector.ts\`, and \`scan-project-onboarding.ts\` to auto-detect \`go.mod\`, \`build/config.yml\`, \`frontend/package.json\`, \`frontend/tsconfig.json\`, \`packageManager: "go"\`, and \`wails3\` / \`go test -race -count=1 ./...\` commands.

---

## [v1.24.0]
- **GroovePack \`v1.6.0\` Support (\`serviceBinding\`, \`fallbackBaseUrl\`, \`getHeaders\` & \`ApiCallInput<T>\`)**: Updated \`groovepack-api\`, \`nextjs-architecture\`, \`groovepack-actions-and-auth.md\`, and \`vinext-cloudflare.md\` to document the single-object \`createHonoClient<AppType>(config)\` signature, native Cloudflare Service Binding support (\`serviceBinding\` + \`fallbackBaseUrl\`), per-request \`getHeaders\`, and direct \`Promise\` support in \`apiAction\` (\`ApiCallInput<T>\`).

---

## [v1.23.0]
- **Dedicated \`GroovePack\` Category & 4 Modular Skills**: Added \`category\` to \`SkillMetadata\`, grouped \`prompts.groupMultiselect\` in the CLI wizard, and introduced 4 dedicated skills (\`groovepack-errors\`, \`groovepack-pipeline\`, \`groovepack-api\`, \`groovepack-logger\`) auto-suggested when \`@3lineas/groovepack\` is in \`package.json\`.
- **GroovePack \`v1.5.0\` Support (\`createAppError\` & 3-Mode \`apiAction\`)**: Replaced manual \`src/errors/app-error.ts\` templates with \`@3lineas/groovepack/errors\` (\`createAppError\` / \`AppError\`), documented the 3 \`apiAction\` modes (\`ActionResponse<T>\`, \`fallback\`, \`throwOnError: true\`), and fixed 3-argument \`logger.*\` calls and invalid \`RestApiClient\` generics across skills.

---

## [v1.22.0]
- **GroovePack \`v1.3.0\` Package Alignment**: Updated \`nextjs-architecture\`, \`react-create-page\`, \`ux-writing\`, \`hono\`, \`controller-orchestration-queues\`, \`error-handling-logging\`, \`testing-vitest\`, \`typescript-clean\`, and \`clean-architecture-ddd\` to use \`@3lineas/groovepack\` via \`pnpm add @3lineas/groovepack\` and its subpath exports (\`/api-action\`, \`/api-client\`, \`/api-toast\`, \`/logger\`, \`/pipeline\`, \`/pipeline/with-d1-transaction\`, \`/vite\`).
- **Complete \`sonner\` Removal & Direct Primitives**: Removed \`sonner\` / \`toast.promise\` in favor of \`@3lineas/groovepack/api-toast\` (Shadcn \`@base-ui/react/toast\`), replaced manual \`Logger\` and \`withD1Transaction\` templates with direct package imports, and standardized single-runtime env vars (\`NEXT_PUBLIC_GROOVEPACK_*\` for Next.js/Vinext or \`GROOVEPACK_*\` for Vite/Node/Workers).

---

## [v1.21.1]
- **Strict Onboarding Guardrails**: Removed ambiguous roadmap/priority triggers from \`onboardingPrompt\` across all 5 languages (\`es\`, \`en\`, \`pt\`, \`it\`, \`fr\`), pointed skills references to \`.grooveskills/skills/\`, and added explicit no-code, no-install, and mandatory stop instructions.
- **00-onboarding.md Future Work & Static Check Rules**: Added \`User Answers & Future Work Rule\` forbidding \`YY-MM-DD-*.md\` task creation, dependency installation, or starting migrations/plans during onboarding, and conditioned static checks on already-installed dependencies.
- **Harness & \`groove-harness\` Alignment**: Updated \`Onboarding Check\` in \`AGENTS.md\`/\`CLAUDE.md\` and \`skills/groove-harness/SKILL.md\` to enforce strict \`.grooveskills/\`-only edits and immediate stop after onboarding completion.

---

## [v1.20.0]
- **Dedicated \`world-class-engineering\` Skill**: Added universal skill (auto-selected by default) enforcing World-Business-Grade root-cause solutions, clean ripple updates, and an explicit scope-down gate.
- **Zero Tech-Debt Patches Rule**: Integrated mandatory **World-Business-Grade by Default (Zero Tech-Debt Patches)** directive into \`AGENTS.md\`/\`CLAUDE.md\`, \`groove-harness\`, \`best-practices\`, and \`odd-ai\`, banning permissive fallbacks, optional auth bypasses, and silent compatibility shims unless explicitly approved by the user.

---

## [v1.19.0]
- **Canonical Versions File & Dynamic Update Prompt**: Introduced \`.grooveskills/VERSIONS.md\` and dynamic, unambiguous copy-and-paste update prompt instructing AI agents to review recent changes and propose an alignment plan before modifying code.
- **Automated Update Notification**: Integrated update prompt emission into \`grooveskills update\`, direct options, and interactive CLI wizards when updating projects with an existing harness.

---

## [v1.18.1]
- **Strict Onboarding Scope & Stop Rule**: Added strict boundary in \`00-onboarding.md\` forbidding application code changes during onboarding, and mandating that the agent stop immediately once onboarding context is verified.
- **Clean Copyable Onboarding Prompt**: Redesigned onboarding prompt terminal display with a top cyan badge and raw copyable plain text without side border artifacts.

---

## [v1.18.0]
- **Semantic Version Traceability**: Persisted semantic version (e.g. \`"1.18.0"\`) in \`.grooveskills/config.json\` instead of static integer, updating it on every install or update run.
- **Project Status Command**: Added \`grooveskills status [path] [--json]\` for inspecting installation status, active agents, installed skills, and version drift.
- **Daily Bitacora Compaction Rule**: Enforced strict limit of at most 10 list items per day in \`.grooveskills/bitacora/YYYY-MM.md\` with mandatory bullet merging/compaction when exceeding.

---

## [v1.17.0]
- **Next.js & Vinext Architecture Skill**: Added canonical \`nextjs-architecture\` skill enforcing 100% Server Pages, server-side data loading via Server Actions, client components restricted to interactive logic, \`loading.tsx\` skeletons, URL state, and GroovePack pipeline.
- **Interactive Full Skill Uninstallation**: Added automatic preselection of installed skills in CLI wizard and clean removal of deselected skills across all agent references, canonical store, and config.

---

## [v1.16.0]
- **1 DB Query/Mutation per Action**: Enforced non-negotiable architectural rule where each database operation must live in an isolated atomic Action (max 1 DB call per action).
- **Mandatory Pipeline Chaining**: Prohibited monolithic use-case actions; multi-step flows and routes must sequence atomic actions via \`Pipeline.send(context).through([...actions])\`.

---

## [v1.15.0]
- **Strict Atomicity Standard**: Enforced 1 method/function per file (<200 lines) and strict type isolation in \`@/types/{domain}/{name}.type.ts\`.
- **Domain within Technical Layers**: Banned monolithic root \`src/domains/\` or \`src/controllers/\` folders in favor of domain subfolders within technical layers (\`src/actions/{domain}/\`, \`src/routes/{domain}/\`).
- **Hono Direct Domain Routes**: Standardized route endpoints delegating directly to atomic Actions or through Pipelines.

---

## [v1.14.0]
- **Standalone Zero-Footprint Security Audit**: Introduced \`npx @3lineas/grooveskills audit [path]\` (alias: \`security-audit\`) running 5 coverage units combining OWASP API Top 10 and NVIDIA SkillSpector rules without writing files to disk.
- **Auditing Artifact Export**: Added optional \`--output <dir>\` flag to export SARIF, Markdown, and actionable remediation prompts.

---

## [v1.13.0]
- **Relative Symlinks for Agent Skills**: Converted copied skill directories in \`.agents/skills/\`, \`.claude/skills/\`, and \`.gemini/skills/\` to relative symbolic links (\`../../.grooveskills/skills/<skill>\`), enabling IDE discovery while leaving folders open for custom user skills.
- **Automatic Legacy Migration**: Automatically migrated legacy skill directories to symbolic links with full transactional rollback safety.
`;
}
