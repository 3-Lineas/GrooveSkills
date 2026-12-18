import * as prompts from "@clack/prompts";
import type { TaskGranularity } from "@/types/harness.types";

export async function promptTaskGranularity(
  defaultGranularity: TaskGranularity = "standard"
): Promise<TaskGranularity | symbol> {
  const options = [
    {
      value: "standard",
      label: "Standard Tasks",
      hint: "Tasks grouped by module or feature",
    },
    {
      value: "atomic-fast",
      label: "Atomic Executor Tasks (Recommended for Helium / Fast Models)",
      hint: "Ultra-compact, self-contained subtasks for clean-session execution",
    },
  ];

  const selected = await prompts.select({
    message: "How should AI agents structure task files in .grooveskills/memory/tasks/?",
    options,
    initialValue: defaultGranularity,
  });

  return selected as TaskGranularity | symbol;
}
