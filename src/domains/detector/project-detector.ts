import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { detectAgents } from "@/domains/detector/detect-agents";
import { detectDependencies } from "@/domains/detector/detect-dependencies";
import { detectInstalledSkills } from "@/domains/detector/detect-installed-skills";
import { detectInstalledAgentProfiles } from "@/domains/detector/detect-installed-agent-profiles";
import { SKILL_CATALOG } from "@/domains/registry/skill-catalog";
import { parseTaskGranularity } from "@/domains/harness/parse-task-granularity";
import type { AgentId } from "@/types/agent.types";
import type { ProjectContext } from "@/types/context.types";
import type { GrooveSkillsConfig, ProjectLanguage, TaskGranularity } from "@/types/harness.types";

function readConfiguredState(targetPath: string): {
  language?: ProjectLanguage;
  bitacoraLanguage?: ProjectLanguage;
  taskGranularity?: TaskGranularity;
  agents?: AgentId[];
  skills?: string[];
  agentProfiles?: string[];
  installedVersion?: string;
  configuredUpdatedAt?: string;
  hasLegacyConfigVersion?: boolean;
} {
  const configPath = join(targetPath, ".grooveskills", "config.json");
  if (!existsSync(configPath)) {
    return {};
  }

  try {
    const raw = readFileSync(configPath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<GrooveSkillsConfig> & { version?: string | number };
    const language =
      typeof parsed.language === "string" ? (parsed.language as ProjectLanguage) : undefined;
    const bitacoraLanguage =
      typeof parsed.bitacoraLanguage === "string"
        ? (parsed.bitacoraLanguage as ProjectLanguage)
        : undefined;
    const taskGranularity = parseTaskGranularity(parsed.taskGranularity);
    const agents = Array.isArray(parsed.agents) ? (parsed.agents as AgentId[]) : undefined;
    const skills = Array.isArray(parsed.skills) ? (parsed.skills as string[]) : undefined;
    const agentProfiles = Array.isArray(parsed.agentProfiles)
      ? (parsed.agentProfiles as string[])
      : undefined;
    const configuredUpdatedAt =
      typeof parsed.updatedAt === "string" ? parsed.updatedAt : undefined;

    let installedVersion: string | undefined;
    let hasLegacyConfigVersion = false;

    if (typeof parsed.version === "string" && parsed.version.trim().length > 0) {
      installedVersion = parsed.version.trim();
    } else if (typeof parsed.version === "number") {
      hasLegacyConfigVersion = true;
    }

    return {
      language,
      bitacoraLanguage,
      taskGranularity,
      agents,
      skills,
      agentProfiles,
      installedVersion,
      configuredUpdatedAt,
      hasLegacyConfigVersion,
    };
  } catch {
    return {};
  }
}

export function detectProjectContext(targetPath: string): ProjectContext {
  const detectedAgents = detectAgents(targetPath);
  const { dependencies, exists } = detectDependencies(targetPath);

  const suggestedSkillIds: string[] = [
    "odd-ai",
    "best-practices",
    "world-class-engineering",
    "first-principles-engineering",
    "ux-writing",
    "docs-standards",
    "security-audit",
    "error-handling-logging",
    "clean-architecture-ddd",
    "external-service-adapters",
    "storage-file-adapters",
    "auth-rbac-policies",
    "controller-orchestration-queues",
    "webhook-idempotency",
    "caching-rate-limiting",
    "env-feature-flags",
  ];

  const isNextOrVinext = dependencies.some((dependencyName) =>
    ["next", "vinext", "@vinext/cloudflare"].includes(dependencyName)
  );
  const isWails = dependencies.includes("wails");
  const isTauri = dependencies.includes("tauri");
  const isNativeOnlyReactNative =
    (dependencies.includes("react-native") || dependencies.includes("expo")) &&
    !dependencies.includes("react-dom");

  for (const skill of SKILL_CATALOG) {
    if (skill.dependencies.length === 0) {
      continue;
    }
    if ((isNextOrVinext || isWails || isTauri || isNativeOnlyReactNative) && skill.id === "react-create-page") {
      continue;
    }
    if (isNativeOnlyReactNative && skill.id === "modern-web-guidance") {
      continue;
    }
    const hasMatch = skill.dependencies.some((dependencyName) =>
      dependencies.includes(dependencyName)
    );
    if (hasMatch && !suggestedSkillIds.includes(skill.id)) {
      suggestedSkillIds.push(skill.id);
    }
  }

  const harnessExists = existsSync(join(targetPath, ".grooveskills", "memory", "context.md"));
  const configuredState = readConfiguredState(targetPath);
  const installedSkillIds = detectInstalledSkills(targetPath, configuredState.skills);
  const installedAgentProfileIds = detectInstalledAgentProfiles(
    targetPath,
    configuredState.agentProfiles
  );

  const hasHono = dependencies.includes("hono");
  const hasNextOrVinext =
    dependencies.includes("next") || dependencies.includes("vinext");
  const hasReact = dependencies.includes("react");
  const hasReactNative =
    dependencies.includes("react-native") || dependencies.includes("expo");
  const hasFlutter = dependencies.includes("flutter");
  const hasGpui = dependencies.includes("gpui");

  const suggestedAgentProfileIds: string[] = [];
  if (hasHono && hasNextOrVinext) {
    suggestedAgentProfileIds.push("cf-turbo-hono-next");
  } else if (hasHono && hasReact) {
    suggestedAgentProfileIds.push("cf-turbo-hono-react");
  } else if (hasNextOrVinext) {
    suggestedAgentProfileIds.push("cf-nextjs");
  }

  if (hasReactNative) {
    suggestedAgentProfileIds.push("react-native");
  }
  if (hasFlutter) {
    suggestedAgentProfileIds.push("flutter");
  }
  if (hasGpui) {
    suggestedAgentProfileIds.push("rust-gpui");
  }
  if (isTauri) {
    suggestedAgentProfileIds.push("rust-tauri");
  }

  const initialAgents =
    configuredState.agents && configuredState.agents.length > 0
      ? Array.from(new Set([...detectedAgents, ...configuredState.agents]))
      : detectedAgents;

  const mergedSuggestedSkills =
    configuredState.skills && configuredState.skills.length > 0
      ? Array.from(new Set([...suggestedSkillIds, ...configuredState.skills]))
      : suggestedSkillIds;

  return {
    targetPath,
    detectedDependencies: dependencies,
    suggestedSkillIds: mergedSuggestedSkills,
    installedSkillIds,
    suggestedAgentProfileIds,
    installedAgentProfileIds,
    detectedAgents: initialAgents,
    packageJsonExists: exists,
    harnessExists,
    configuredLanguage: configuredState.language,
    configuredBitacoraLanguage: configuredState.bitacoraLanguage,
    configuredTaskGranularity: configuredState.taskGranularity,
    configuredSkills: configuredState.skills,
    configuredAgentProfiles: configuredState.agentProfiles,
    configuredAgents: configuredState.agents,
    installedVersion: configuredState.installedVersion,
    configuredUpdatedAt: configuredState.configuredUpdatedAt,
    hasLegacyConfigVersion: configuredState.hasLegacyConfigVersion,
  };
}
