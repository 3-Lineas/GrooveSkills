import { GroupMultiSelectPrompt } from "@clack/core";
import color from "picocolors";
import { SKILL_CATALOG } from "@/domains/registry/skill-catalog";
import type { SkillCategory, SkillMetadata } from "@/types/skill.types";

const CATEGORY_ORDER: SkillCategory[] = [
  "Core & Methodology",
  "Architecture & Adapters",
  "GroovePack",
  "Languages & Testing",
  "Frameworks & UI",
];

interface SkillOption {
  value: string;
  label: string;
  group?: string | boolean;
}

function buildGroupedSkillOptions(
  selectableSkills: SkillMetadata[]
): Record<string, SkillOption[]> {
  const groupedOptions: Record<string, SkillOption[]> = {};

  for (const category of CATEGORY_ORDER) {
    const categorySkills = selectableSkills.filter((skill) => skill.category === category);
    if (categorySkills.length === 0) {
      continue;
    }

    groupedOptions[category] = categorySkills.map((skill) => ({
      value: skill.id,
      label: skill.name,
    }));
  }

  return groupedOptions;
}

function renderSkillOption(
  option: SkillOption,
  isCursor: boolean,
  selectedValues: string[],
  isGroupSelected: (group: string) => boolean
): string {
  const isGroupHeader = option.group === true;
  const isChecked = isGroupHeader
    ? isGroupSelected(option.value)
    : selectedValues.includes(option.value);

  const cursorPrefix = isCursor ? color.cyan("❯") : " ";
  const checkbox = isChecked ? color.green("◼") : color.dim("◻");
  const prefix = isGroupHeader ? "" : "  ";
  const labelText = isCursor
    ? color.bold(color.white(option.label))
    : isChecked
      ? option.label
      : color.dim(option.label);

  return `${cursorPrefix} ${prefix}${checkbox} ${labelText}`;
}

function sliceViewportOptions(
  options: SkillOption[],
  cursor: number,
  maxItems: number
): { visible: SkillOption[]; startIndex: number; hasMoreAbove: boolean; hasMoreBelow: boolean } {
  const total = options.length;
  if (total <= maxItems) {
    return { visible: options, startIndex: 0, hasMoreAbove: false, hasMoreBelow: false };
  }

  let startIndex = 0;
  if (cursor >= startIndex + maxItems - 3) {
    startIndex = Math.max(Math.min(cursor - maxItems + 3, total - maxItems), 0);
  } else if (cursor < startIndex + 2) {
    startIndex = Math.max(cursor - 2, 0);
  }

  const endIndex = Math.min(startIndex + maxItems, total);
  return {
    visible: options.slice(startIndex, endIndex),
    startIndex,
    hasMoreAbove: startIndex > 0,
    hasMoreBelow: endIndex < total,
  };
}

export async function promptSkills(
  suggestedSkillIds: string[],
  installedSkillIds: string[] = []
): Promise<string[] | symbol> {
  const selectableSkills = SKILL_CATALOG.filter((skill) => !skill.isCoreHarness);
  const hasInstalledSkills = installedSkillIds.length > 0;
  const initialValues = hasInstalledSkills
    ? Array.from(new Set([...installedSkillIds, ...suggestedSkillIds]))
    : suggestedSkillIds;
  const groupedOptions = buildGroupedSkillOptions(selectableSkills);

  const prompt = new GroupMultiSelectPrompt({
    options: groupedOptions,
    initialValues,
    required: !hasInstalledSkills,
    render() {
      const title = `${color.gray("│")}\n${color.cyan("◆")}  Which skills would you like to install in this project?\n`;

      if (this.state === "submit") {
        const count = this.value.length;
        return `${color.gray("│")}\n${color.green("◇")}  Which skills would you like to install in this project?\n${color.gray("│")}  ${color.dim(`${count} skill(s) selected`)}\n`;
      }

      if (this.state === "cancel") {
        return `${color.gray("│")}\n${color.red("■")}  Which skills would you like to install in this project?\n${color.gray("│")}  ${color.strikethrough(color.dim("Cancelled"))}\n${color.gray("│")}\n`;
      }

      const terminalRows = process.stdout.rows ?? 24;
      const maxItems = Math.max(8, Math.min(18, terminalRows - 6));
      const { visible, startIndex, hasMoreAbove, hasMoreBelow } = sliceViewportOptions(
        this.options as SkillOption[],
        this.cursor,
        maxItems
      );

      const lines = visible.map((option, index) => {
        const isTopEllipsis = index === 0 && hasMoreAbove;
        const isBottomEllipsis = index === visible.length - 1 && hasMoreBelow;
        if (isTopEllipsis || isBottomEllipsis) {
          return color.dim("  ...");
        }
        return renderSkillOption(
          option,
          startIndex + index === this.cursor,
          this.value,
          (group) => this.isGroupSelected(group)
        );
      });

      const border = this.state === "error" ? color.yellow("│") : color.cyan("│");
      const footer =
        this.state === "error"
          ? `${color.yellow("└")}  ${color.yellow(this.error)}\n`
          : `${color.cyan("└")}  ${color.dim("↑/↓ move • space toggle • enter confirm")}\n`;

      return `${title}${border}  ${lines.join(`\n${border}  `)}\n${footer}`;
    },
  });

  return prompt.prompt() as Promise<string[] | symbol>;
}
