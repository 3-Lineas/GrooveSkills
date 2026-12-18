import type { TaskGranularity } from "@/types/harness.types";

export function buildAtomicTaskDirective(taskGranularity: TaskGranularity): string {
  if (taskGranularity !== "atomic-fast") {
    return "";
  }

  return `\n- **Atomic Executor Tasks (\`taskGranularity: "atomic-fast"\`)**:
  - When authoring a plan in \`.grooveskills/memory/tasks/YY-MM-DD-<slug>.md\` during **Lane 3 (Spec)** or **Lane 2 (Task)**, split all work into independent, atomic subtasks where each subtask touches **1 to 3 files max** (<200 lines each).
  - Each subtask MUST be self-contained and explicitly declare:
    1. **Target Files:** exact paths to create or modify.
    2. **Contract / Input-Output:** exact types, function signatures, or schemas (zero architectural guesswork required).
    3. **Relevant Skills:** exact skills to read before writing code.
    4. **Verification Command:** deterministic command to validate that individual subtask (e.g., targeted test or typecheck).
  - Each subtask is designed to execute in a **clean session** with a fast, lightweight executor model (\`Gemini Helium Medium\` / \`Hydrogen Medium\`) without carrying over planning history.`;
}
