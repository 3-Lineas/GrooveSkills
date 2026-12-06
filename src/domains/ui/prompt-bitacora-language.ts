import * as prompts from "@clack/prompts";
import { SUPPORTED_LANGUAGES } from "@/domains/harness/harness-languages";
import type { ProjectLanguage } from "@/types/harness.types";

export async function promptBitacoraLanguage(
  userLanguage: ProjectLanguage,
  defaultBitacoraLanguage?: ProjectLanguage
): Promise<ProjectLanguage | symbol> {
  if (userLanguage === "en") {
    return "en";
  }

  const userLanguageConfig = SUPPORTED_LANGUAGES[userLanguage];
  const initialValue: ProjectLanguage =
    defaultBitacoraLanguage === "en" || defaultBitacoraLanguage === userLanguage
      ? defaultBitacoraLanguage
      : userLanguage;

  const options = [
    {
      value: userLanguage,
      label: `${userLanguageConfig.nativeName} (${userLanguageConfig.name})`,
      hint: "Same language as user-facing communication",
    },
    {
      value: "en",
      label: "English",
      hint: "Recommended for lower token consumption",
    },
  ];

  const selected = await prompts.select({
    message: "Which language should AI agents use for the daily bitacora?",
    options,
    initialValue,
  });

  return selected as ProjectLanguage | symbol;
}
