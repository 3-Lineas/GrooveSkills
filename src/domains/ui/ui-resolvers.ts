import * as prompts from "@clack/prompts";
import { promptLanguage } from "@/domains/ui/prompt-language";
import { promptBitacoraLanguage } from "@/domains/ui/prompt-bitacora-language";
import { promptConfirmOverwrite } from "@/domains/ui/prompt-confirm-overwrite";
import { verifySkillExists } from "@/domains/installer/verify-skill-exists";
import { SKILL_CATALOG } from "@/domains/registry/skill-catalog";
import type { AgentId } from "@/types/agent.types";
import type { ProjectLanguage } from "@/types/harness.types";

export async function resolveLanguageSelection(
  _harnessExists: boolean,
  configuredLanguage?: ProjectLanguage,
  _forceOnboarding?: boolean
): Promise<ProjectLanguage> {
  const languageSelection = await promptLanguage(configuredLanguage ?? "es");
  if (prompts.isCancel(languageSelection)) {
    prompts.cancel("Installation cancelled. Have a wonderful day!");
    process.exit(0);
  }

  return languageSelection as ProjectLanguage;
}

export async function resolveBitacoraLanguageSelection(
  userLanguage: ProjectLanguage,
  configuredBitacoraLanguage?: ProjectLanguage
): Promise<ProjectLanguage> {
  if (userLanguage === "en") {
    return "en";
  }

  const bitacoraSelection = await promptBitacoraLanguage(
    userLanguage,
    configuredBitacoraLanguage
  );
  if (prompts.isCancel(bitacoraSelection)) {
    prompts.cancel("Installation cancelled. Have a wonderful day!");
    process.exit(0);
  }

  return bitacoraSelection as ProjectLanguage;
}

export async function resolveOverwriteConfirmation(
  targetPath: string,
  selectedSkills: string[],
  selectedAgents: AgentId[]
): Promise<boolean> {
  const anyExists = selectedSkills.some((skillId) => {
    const skillMetadata = SKILL_CATALOG.find((skill) => skill.id === skillId);
    return skillMetadata
      ? verifySkillExists(targetPath, skillMetadata.directoryName, selectedAgents)
      : false;
  });

  if (!anyExists) {
    return true;
  }

  const overwriteConfirmed = await promptConfirmOverwrite();
  if (prompts.isCancel(overwriteConfirmed) || !overwriteConfirmed) {
    prompts.cancel("Installation stopped to protect existing skills.");
    process.exit(0);
  }

  return Boolean(overwriteConfirmed);
}
