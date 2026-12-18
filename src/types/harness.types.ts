import type { AgentId } from "@/types/agent.types";

export type ProjectLanguage = "es" | "en" | "pt" | "it" | "fr";

export type TaskGranularity = "standard" | "atomic-fast";

export interface GrooveSkillsConfig {
  version: string;
  harness: boolean;
  language?: ProjectLanguage;
  bitacoraLanguage?: ProjectLanguage;
  taskGranularity?: TaskGranularity;
  agents: AgentId[];
  skills: string[];
  agentProfiles?: string[];
  updatedAt: string;
}

export interface HarnessInstallOptions {
  targetPath: string;
  selectedAgents: AgentId[];
  selectedSkillIds: string[];
  detectedDependencies: string[];
  language?: ProjectLanguage;
  bitacoraLanguage?: ProjectLanguage;
  taskGranularity?: TaskGranularity;
  forceOnboarding?: boolean;
  transaction?: import("@/domains/fs/install-transaction").InstallTransaction;
}

export interface HarnessInstallResult {
  createdFiles: string[];
  onboardingInitialized: boolean;
}

export interface CompactedTasksGroupResult {
  periodKey: string;
  granularity: "daily" | "monthly";
  compactedFileName: string;
  sourceFileNames: string[];
  carryOverCount: number;
}

export interface ParsedTaskEntry {
  fileName: string;
  datePrefix: string;
  title: string;
  status: string;
  outcome: string;
  evidenceLines: string[];
  pendingItems: string[];
  isPreCompactedDaily: boolean;
  rawBody: string;
}
