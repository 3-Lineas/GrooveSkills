import * as prompts from "@clack/prompts";
import { promptTaskGranularity } from "@/domains/ui/prompt-task-granularity";
import type { TaskGranularity } from "@/types/harness.types";

export async function resolveTaskGranularitySelection(
  configuredGranularity?: TaskGranularity,
  overrideGranularity?: TaskGranularity
): Promise<TaskGranularity> {
  if (overrideGranularity) {
    return overrideGranularity;
  }

  const selection = await promptTaskGranularity(configuredGranularity ?? "standard");
  if (prompts.isCancel(selection)) {
    prompts.cancel("Installation cancelled. Have a wonderful day!");
    process.exit(0);
  }

  return selection as TaskGranularity;
}
