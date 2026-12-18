import * as v from "valibot";
import type { TaskGranularity } from "@/types/harness.types";

const TaskGranularitySchema = v.picklist(["standard", "atomic-fast"]);

export function parseTaskGranularity(rawValue: unknown): TaskGranularity | undefined {
  const result = v.safeParse(TaskGranularitySchema, rawValue);
  if (!result.success) {
    return undefined;
  }
  return result.output;
}
