import type { ProjectLanguage, TaskGranularity } from "@/types/harness.types";
import { SUPPORTED_LANGUAGES } from "@/domains/harness/harness-languages";
import { resolveGrooveSkillsVersion } from "@/domains/harness/resolve-grooveskills-version";
import { buildAtomicTaskDirective } from "@/domains/harness/build-atomic-task-directive";

export function buildAgentHarnessBlock(
  language: ProjectLanguage = "es",
  version: string = resolveGrooveSkillsVersion(),
  bitacoraLanguage: ProjectLanguage = language,
  taskGranularity: TaskGranularity = "standard"
): string {
  const languageConfig = SUPPORTED_LANGUAGES[language];
  const bitacoraLanguageConfig = SUPPORTED_LANGUAGES[bitacoraLanguage];
  const atomicTaskDirective = buildAtomicTaskDirective(taskGranularity);

  return `<!-- grooveskills:harness:start -->
# GrooveSkills Harness — Agent Rules & Memory

This project uses the **GrooveSkills Harness** (\`v${version}\`) located in \`.grooveskills/\`.

## 1. Mandatory .grooveskills-First Read (Zero Project Re-Scanning)
- **First Step**: On EVERY turn or prompt, the agent MUST immediately read \`.grooveskills/\` FIRST:
  1. \`.grooveskills/memory/context.md\` (project architecture, conventions, and scripts).
  2. \`.grooveskills/memory/decisions.md\` (agreed architectural decisions & ADRs).
  3. Active tasks in \`.grooveskills/memory/tasks/\`. If task files from previous days or months exist, run **Task Compaction (Daily & Monthly)** before starting new tasks.
- **Zero Full-Project Re-Scanning**: DO NOT re-scan the entire codebase, file tree, or directory structure on every interaction. The architecture and conventions are already indexed in \`.grooveskills/\`. Read only the specific target files needed for the active task.

## 2. Three-Lane ODD Protocol
- **Onboarding Check**: If \`.grooveskills/memory/tasks/00-onboarding.md\` has \`status: pending\`, complete its checklist to enrich \`context.md\` and \`decisions.md\`, set its status to \`completed\`, summarize what was documented, and STOP to wait for the user's next prompt. During onboarding, ONLY edit \`context.md\`, \`decisions.md\`, \`00-onboarding.md\`, and \`bitacora/\`; NEVER install dependencies, create \`YY-MM-DD-*.md\` tasks, or start implementing features or migrations mentioned in Q&A answers.
- **Authorize & Explore**: Follow the 7-step ODD protocol (Authorize, Explore, Resolve, Classify, Track & Hypothesize, Execute, Verify).
- **Lane 1 (Answer)**: Explanations, audits, or questions. Read-only; write zero code.
- **Lane 2 (Task)**: Direct implementation. Declare Outcome Hypothesis and checklist in \`.grooveskills/memory/tasks/YY-MM-DD-<slug>.md\` (e.g. \`26-11-08-auth-flow.md\`). Maintain chronological order; if any task files do not follow this pattern, correct them. Only check off tasks with observed evidence under \`Evidence\` (including Post-Task Security Gate on trust boundary changes).
- **Lane 3 (Spec)**: Ambiguous or high-impact architecture. Clarify and validate the spec in \`.grooveskills/memory/tasks/YY-MM-DD-<slug>.md\` before writing code.${atomicTaskDirective}
- **Task Compaction Rule (Daily & Monthly)**:
  - **Daily (previous days in current month)**: When starting a new day, compact all \`YY-MM-DD-<slug>.md\` files from previous days (\`YY-MM-DD < today\`) into one file per day (\`.grooveskills/memory/tasks/YY-MM-DD.md\`, e.g. \`26-12-16.md\`) and delete the source \`YY-MM-DD-<slug>.md\` files for those days.
  - **Monthly (previous months)**: When in a new month, compact all \`YY-MM-DD-<slug>.md\` and \`YY-MM-DD.md\` files from any previous month (\`YY-MM < currentMonth\`) into one file per month (\`.grooveskills/memory/tasks/YY-MM.md\`, e.g. \`26-11.md\`, organized by \`## YYYY-MM-DD\` sections in reverse chronological order) and delete those compacted daily/task files.
  - **Content & Carry-Over**: Preserve each task's title, final status, concise outcome summary, and verified \`Evidence\` receipts. If any compacted task had \`in-progress\` or \`pending\` items, preserve them under \`## Carry-Over (Pending)\` (and create a new today \`YY-MM-DD-<slug>.md\` when resuming that work).
  - **Protected Files**: Never compact or delete \`00-onboarding.md\`, \`_template.md\`, today's active tasks, or already-compacted \`YY-MM.md\` files.

## 3. Daily Bitacora (\`.grooveskills/bitacora/YYYY-MM.md\`)
- **Purpose**: Maintain a daily summary of what was done so the developer can update external trackers (Jira, Trello, ClickUp, Linear).
- **Format**: Strictly format \`YYYY-MM-DD\` with concise bullet points (\`- ...\`), NO tables.
\`\`\`markdown
YYYY-MM-DD
- Se agrego tal funcionalidad...
- Se corrigio tal problema...
\`\`\`
- **Storage**: One file per month located at \`.grooveskills/bitacora/YYYY-MM.md\` (e.g. \`.grooveskills/bitacora/2026-11.md\`).
- **Order**: Reverse chronological (most recent day at the top of the file).
- **Language**: Write all bitacora entries strictly in **${bitacoraLanguageConfig.nativeName}** (\`${bitacoraLanguage}\`).
- **Update Frequency**: Update on every agent interaction that delivers progress (code changes, fixes, specs, or audits).
- **Max 10 Items per Day (Compaction Rule)**: Each date section (\`YYYY-MM-DD\`) MUST NOT exceed **10 list items** (flat \`- ...\` bullets only, zero nested sub-bullets). If adding progress would exceed 10 items for a day, rewrite and compact/merge related bullets into concise high-level summaries so the day stays at **<= 10 items** without losing key outcomes. Do NOT link or reference internal task files.

## 4. Language Policy (English-First & Project UI Copy)
- **English-First & Concise Rule**: ALL agent responses in chat MUST be written strictly in **English** and be **concise** (unless the user explicitly requests another language for a specific reply). Write all technical artifacts, code, comments, plans, walkthroughs, task files, ADRs, and internal docs strictly in **English**.
- **Exceptions**: Only end-user-facing UI copy in the project code (messages, form validations, errors, CTAs, notifications) and the daily bitacora (\`${bitacoraLanguage}\`) may use another language.
- **Project UI Copy Language**: \`${language}\` (${languageConfig.nativeName}). ${languageConfig.instruction}

## 5. Memory Locations
- Architecture context: \`.grooveskills/memory/context.md\`
- Technical decisions (ADR): \`.grooveskills/memory/decisions.md\`
- Active tasks & compacted summaries: \`.grooveskills/memory/tasks/\` (\`YY-MM-DD-<slug>.md\` active, \`YY-MM-DD.md\` daily, \`YY-MM.md\` monthly)
- Daily bitacora: \`.grooveskills/bitacora/\`

## 6. Strict Architectural Non-Negotiables
- **1 Function/Method per File (100% Atomic)**: Every code file must export at most ONE function, method, action, route handler, component, hook, schema, or type. Never group multiple helpers or methods in one file.
- **1 DB Call per Action & Pipeline Chaining**: Every database query or mutation lives in an isolated atomic Action (max 1 DB query per Action). Monolithic use-case actions are forbidden; routes chain atomic actions via \`Pipeline.send(context).through([...actions])\`.
- **Type Isolation**: Never declare data interfaces or types inline. Only a UI component's own \`Props\` interface can be inline in its \`.tsx\` file; all other domain/data types live in \`@/types/{domain}/{name}.type.ts\`.
- **Domain within Technical Layers**: Organize by \`{domain}\` subfolders inside each technical layer (\`src/actions/{domain}/\`, \`src/routes/{domain}/\`, \`src/dtos/{domain}/\`, \`src/types/{domain}/\`, \`src/errors/{domain}/\`). Never create root \`src/domains/\` or \`src/controllers/\` folders.
- **Hono Route Architecture**: Endpoints live in \`src/routes/{domain}/{action}.route.ts\` and delegate to atomic Actions (direct call for 1 single-read action, or via \`Pipeline\` for multi-step flows). Subfolders like \`src/routes/{surface}/{domain}/\` are only allowed if serving 2+ distinct surfaces (e.g. \`web\` and \`mobile\`).
- **World-Business-Grade by Default (Zero Tech-Debt Patches)**: Every task MUST be delivered to production enterprise standards (strict security boundaries, clean root-cause fixes, updated tests/callers, zero workarounds). NEVER introduce permissive fallbacks, optional auth bypasses, silent shims, or dual insecure code paths "to avoid breaking existing tests or legacy clients." If enforcing the clean standard impacts callers or tests, update them cleanly—or stop and ask the user before scoping down. A reduced scope or temporary bridge is ONLY permitted when explicitly defined and approved by the user.

## 7. Concise Output & Artifacts Protocol
- **General Rules**: All agent responses must be strictly in English and concise. No greetings, filler, meta-commentary, or restating the prompt. Use bullet points over paragraphs. Omit sections that have nothing relevant to report. Write all plans, walkthroughs, and code comments in English.
- **Implementation Plan Template** (<150 words unless multi-service):
  - \`### Goal\` (1 sentence describing the target state)
  - \`### Changes\` (\`- \`[path/to/file]\`: [1-line edit/addition]\` / \`[Create — purpose]\`)
  - \`### Verification\` (\`- \`[exact test/build/typecheck command]\`\`)
  - \`### Risks / Open Questions\` *(omit if none)*
- **Walkthrough Template** (<100 words, no full files or long diffs):
  - \`### Summary\` (1-2 bullets summarizing what was implemented/fixed)
  - \`### Modified Files\` (\`- \`[path/to/file]\`: [Brief delta]\`)
  - \`### Verification\` (\`- \`[command]\`: PASS / FAIL\`)
  - \`### Next Steps / Caveats\` *(omit if none)*
<!-- grooveskills:harness:end -->`;
}
