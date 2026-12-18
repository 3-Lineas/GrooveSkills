import { existsSync, readFileSync } from "node:fs";
import { getProjectConfigPath } from "@/domains/project-store/project-paths";
import { safeWriteFileSync } from "@/domains/fs/safe-file-writer";
import { resolveGrooveSkillsVersion } from "@/domains/harness/resolve-grooveskills-version";
import { parseTaskGranularity } from "@/domains/harness/parse-task-granularity";
import type { InstallTransaction } from "@/domains/fs/install-transaction";
import type { GrooveSkillsConfig, ProjectLanguage, TaskGranularity } from "@/types/harness.types";
import type { AgentId } from "@/types/agent.types";

interface ParsedConfigState {
  skills: string[];
  agents: AgentId[];
  agentProfiles: string[];
  harness: boolean;
  language?: ProjectLanguage;
  bitacoraLanguage?: ProjectLanguage;
  taskGranularity?: TaskGranularity;
}

function readExistingConfig(configPath: string): ParsedConfigState {
  const fallback: ParsedConfigState = {
    skills: [],
    agents: [],
    agentProfiles: [],
    harness: false,
  };

  if (!existsSync(configPath)) {
    return fallback;
  }

  try {
    const raw = readFileSync(configPath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<GrooveSkillsConfig> & { version?: string | number };

    return {
      skills: Array.isArray(parsed.skills) ? parsed.skills : [],
      agents: Array.isArray(parsed.agents) ? parsed.agents : [],
      agentProfiles: Array.isArray(parsed.agentProfiles) ? parsed.agentProfiles : [],
      harness: typeof parsed.harness === "boolean" ? parsed.harness : false,
      language: typeof parsed.language === "string" ? (parsed.language as ProjectLanguage) : undefined,
      bitacoraLanguage:
        typeof parsed.bitacoraLanguage === "string"
          ? (parsed.bitacoraLanguage as ProjectLanguage)
          : undefined,
      taskGranularity: parseTaskGranularity(parsed.taskGranularity),
    };
  } catch {
    return fallback;
  }
}

export function writeProjectConfig(
  targetPath: string,
  newSkills: string[],
  newAgents: AgentId[],
  harnessEnabled: boolean,
  language?: ProjectLanguage,
  transaction?: InstallTransaction,
  skillsToRemove: string[] = [],
  newAgentProfiles: string[] = [],
  agentProfilesToRemove: string[] = [],
  bitacoraLanguage?: ProjectLanguage,
  taskGranularity?: TaskGranularity
): string {
  const configPath = getProjectConfigPath(targetPath);
  if (transaction) {
    transaction.recordBeforeWrite(configPath);
  }

  const existing = readExistingConfig(configPath);
  const removalSet = new Set(skillsToRemove);
  const profileRemovalSet = new Set(agentProfilesToRemove);

  const mergedSkills = Array.from(new Set([...existing.skills, ...newSkills])).filter(
    (skillId) => !removalSet.has(skillId)
  );
  const mergedAgents = Array.from(new Set([...existing.agents, ...newAgents]));
  const mergedAgentProfiles = Array.from(
    new Set([...existing.agentProfiles, ...newAgentProfiles])
  ).filter((profileId) => !profileRemovalSet.has(profileId));
  const resolvedLanguage = language ?? existing.language ?? "es";
  const resolvedBitacoraLanguage =
    bitacoraLanguage ?? existing.bitacoraLanguage ?? resolvedLanguage;
  const resolvedTaskGranularity = taskGranularity ?? existing.taskGranularity ?? "standard";
  const isHarnessActive = existing.harness || harnessEnabled;

  const config: GrooveSkillsConfig = {
    version: resolveGrooveSkillsVersion(),
    harness: isHarnessActive,
    ...(isHarnessActive
      ? {
          language: resolvedLanguage,
          bitacoraLanguage: resolvedBitacoraLanguage,
          taskGranularity: resolvedTaskGranularity,
        }
      : {}),
    agents: mergedAgents,
    skills: mergedSkills,
    ...(mergedAgentProfiles.length > 0 ? { agentProfiles: mergedAgentProfiles } : {}),
    updatedAt: new Date().toISOString(),
  };

  const outcome = safeWriteFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
  if (outcome.strategy === "replaced" && transaction) {
    transaction.recordReplacedFile(configPath, outcome.previousOwnerUid);
  }

  return configPath;
}
