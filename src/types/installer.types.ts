import type { AgentId } from "@/types/agent.types";
import type { ProjectLanguage } from "@/types/harness.types";
import type { ReplacedFileNotice } from "@/domains/fs/install-transaction";

export interface InstallOptions {
  targetPath: string;
  selectedSkillIds: string[];
  selectedAgents: AgentId[];
  forceOverwrite: boolean;
  enableHarness?: boolean;
  detectedDependencies?: string[];
  language?: ProjectLanguage;
  bitacoraLanguage?: ProjectLanguage;
  forceOnboarding?: boolean;
  skillsToRemove?: string[];
  selectedAgentProfileIds?: string[];
  agentProfilesToRemove?: string[];
}

export interface InstallResult {
  installedSkills: string[];
  configuredAgents: AgentId[];
  createdFiles: string[];
  harnessInitialized: boolean;
  language?: ProjectLanguage;
  bitacoraLanguage?: ProjectLanguage;
  replacedFiles?: ReplacedFileNotice[];
  removedSkills?: string[];
  installedAgentProfiles?: string[];
  removedAgentProfiles?: string[];
  installedVersion: string;
}
