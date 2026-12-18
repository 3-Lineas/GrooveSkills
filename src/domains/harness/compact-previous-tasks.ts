import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { safeWriteFileSync } from "@/domains/fs/safe-file-writer";
import { parseTaskEntry } from "@/domains/harness/parse-task-entry";
import type { InstallTransaction } from "@/domains/fs/install-transaction";
import type { CompactedTasksGroupResult, ParsedTaskEntry } from "@/types/harness.types";

const MONTHLY_FILE_REGEX = /^(\d{2}-\d{2})\.md$/;
const DAILY_FILE_REGEX = /^(\d{2}-\d{2}-\d{2})\.md$/;
const SLUG_TASK_REGEX = /^(\d{2}-\d{2}-\d{2})-(.+)\.md$/;

function formatTodayPrefix(date: Date): string {
  const yearTwoDigits = String(date.getFullYear()).slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${yearTwoDigits}-${month}-${day}`;
}

function appendToGroup(
  groupMap: Map<string, ParsedTaskEntry[]>,
  key: string,
  entry: ParsedTaskEntry
): void {
  const list = groupMap.get(key) ?? [];
  list.push(entry);
  groupMap.set(key, list);
}

function renderTaskEntry(entry: ParsedTaskEntry, headingLevel: string): string {
  if (entry.isPreCompactedDaily) {
    return entry.rawBody;
  }

  const lines: string[] = [`${headingLevel} ${entry.title} (\`${entry.status}\`)`];
  if (entry.outcome) {
    lines.push(`- **Outcome**: ${entry.outcome}`);
  }
  if (entry.evidenceLines.length > 0) {
    lines.push("- **Evidence**:");
    for (const evidence of entry.evidenceLines) {
      lines.push(evidence.startsWith("-") ? `  ${evidence}` : `  - ${evidence}`);
    }
  }
  if (entry.pendingItems.length > 0) {
    lines.push("- **Carry-Over (Pending)**:");
    for (const item of entry.pendingItems) {
      lines.push(item.startsWith("-") ? `  ${item}` : `  - ${item}`);
    }
  }
  return lines.join("\n");
}

function writeCompactedFile(
  tasksDir: string,
  targetFileName: string,
  headerTitle: string,
  bodyContent: string,
  sourceFileNames: string[],
  transaction?: InstallTransaction
): void {
  const targetPath = join(tasksDir, targetFileName);
  const existingContent = existsSync(targetPath) ? readFileSync(targetPath, "utf-8").trim() : "";
  const nextContent = existingContent
    ? `${existingContent}\n\n---\n\n${bodyContent}\n`
    : `# ${headerTitle}\n\n${bodyContent}\n`;

  transaction?.recordBeforeWrite(targetPath);
  for (const sourceName of sourceFileNames) {
    transaction?.recordBeforeWrite(join(tasksDir, sourceName));
  }

  safeWriteFileSync(targetPath, nextContent);
  for (const sourceName of sourceFileNames) {
    rmSync(join(tasksDir, sourceName), { force: true });
  }
}

export function compactPreviousTasks(
  tasksDir: string,
  todayPrefix?: string,
  transaction?: InstallTransaction
): CompactedTasksGroupResult[] {
  if (!existsSync(tasksDir)) {
    return [];
  }

  const resolvedToday = todayPrefix ?? formatTodayPrefix(new Date());
  const currentMonth = resolvedToday.slice(0, 5);
  const dailyGroups = new Map<string, ParsedTaskEntry[]>();
  const monthlyGroups = new Map<string, ParsedTaskEntry[]>();

  for (const fileName of readdirSync(tasksDir).sort()) {
    if (!fileName.endsWith(".md") || fileName === "00-onboarding.md" || fileName.startsWith("_")) {
      continue;
    }
    if (MONTHLY_FILE_REGEX.test(fileName)) {
      continue;
    }

    const dailyMatch = fileName.match(DAILY_FILE_REGEX);
    if (dailyMatch?.[1]) {
      const datePrefix = dailyMatch[1];
      const monthPrefix = datePrefix.slice(0, 5);
      if (monthPrefix >= currentMonth) {
        continue;
      }
      const content = readFileSync(join(tasksDir, fileName), "utf-8");
      appendToGroup(monthlyGroups, monthPrefix, parseTaskEntry(fileName, content, datePrefix, true));
      continue;
    }

    const slugMatch = fileName.match(SLUG_TASK_REGEX);
    if (!slugMatch?.[1] || slugMatch[1] >= resolvedToday) {
      continue;
    }

    const datePrefix = slugMatch[1];
    const monthPrefix = datePrefix.slice(0, 5);
    const content = readFileSync(join(tasksDir, fileName), "utf-8");
    const entry = parseTaskEntry(fileName, content, datePrefix, false);

    if (monthPrefix < currentMonth) {
      appendToGroup(monthlyGroups, monthPrefix, entry);
      continue;
    }
    appendToGroup(dailyGroups, datePrefix, entry);
  }

  const results: CompactedTasksGroupResult[] = [];

  for (const [datePrefix, entries] of [...dailyGroups.entries()].sort()) {
    const targetFileName = `${datePrefix}.md`;
    const body = entries.map((entry) => renderTaskEntry(entry, "##")).join("\n\n");
    const sourceFileNames = entries.map((entry) => entry.fileName);
    const carryOverCount = entries.reduce((sum, entry) => sum + entry.pendingItems.length, 0);

    writeCompactedFile(tasksDir, targetFileName, `Tasks Summary: 20${datePrefix}`, body, sourceFileNames, transaction);
    results.push({ periodKey: datePrefix, granularity: "daily", compactedFileName: targetFileName, sourceFileNames, carryOverCount });
  }

  for (const [monthPrefix, entries] of [...monthlyGroups.entries()].sort()) {
    const targetFileName = `${monthPrefix}.md`;
    const byDate = new Map<string, ParsedTaskEntry[]>();
    for (const entry of entries) {
      appendToGroup(byDate, entry.datePrefix, entry);
    }

    const dateSections = [...byDate.entries()]
      .sort(([firstDate], [secondDate]) => secondDate.localeCompare(firstDate))
      .map(([datePrefix, dayEntries]) => {
        const rendered = dayEntries.map((entry) => renderTaskEntry(entry, "###")).join("\n\n");
        return `## 20${datePrefix}\n\n${rendered}`;
      });

    const sourceFileNames = entries.map((entry) => entry.fileName);
    const carryOverCount = entries.reduce((sum, entry) => sum + entry.pendingItems.length, 0);

    writeCompactedFile(tasksDir, targetFileName, `Tasks Summary: 20${monthPrefix}`, dateSections.join("\n\n---\n\n"), sourceFileNames, transaction);
    results.push({ periodKey: monthPrefix, granularity: "monthly", compactedFileName: targetFileName, sourceFileNames, carryOverCount });
  }

  return results;
}
