import type { AgentId } from "@/types/agent.types";
import type { ProjectLanguage, TaskGranularity } from "@/types/harness.types";

export interface ProjectContext {
  targetPath: string;
  detectedDependencies: string[];
  suggestedSkillIds: string[];
  installedSkillIds: string[];
  suggestedAgentProfileIds?: string[];
  installedAgentProfileIds?: string[];
  detectedAgents: AgentId[];
  packageJsonExists: boolean;
  harnessExists: boolean;
  configuredLanguage?: ProjectLanguage;
  configuredBitacoraLanguage?: ProjectLanguage;
  configuredTaskGranularity?: TaskGranularity;
  configuredSkills?: string[];
  configuredAgentProfiles?: string[];
  configuredAgents?: AgentId[];
  installedVersion?: string;
  configuredUpdatedAt?: string;
  hasLegacyConfigVersion?: boolean;
}

