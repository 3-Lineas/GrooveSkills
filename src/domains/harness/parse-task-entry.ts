import type { ParsedTaskEntry } from "@/types/harness.types";

function extractSectionLines(content: string, headingName: string): string[] {
  const lines = content.split(/\r?\n/);
  const targetHeading = `## ${headingName}`.toLowerCase();
  const collected: string[] = [];
  let inSection = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.toLowerCase() === targetHeading) {
      inSection = true;
      continue;
    }
    if (inSection && trimmed.startsWith("## ")) {
      break;
    }
    if (inSection && trimmed.length > 0) {
      collected.push(trimmed);
    }
  }

  return collected;
}

export function parseTaskEntry(
  fileName: string,
  content: string,
  datePrefix: string,
  isPreCompactedDaily: boolean
): ParsedTaskEntry {
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch?.[1]?.trim() || fileName.replace(/\.md$/, "");
  const frontmatterStatus = content.match(/^status:\s*(.+)$/m)?.[1]?.trim();
  const bulletStatus = content.match(/^-\s*\*\*Status\*\*:\s*(.+)$/im)?.[1]?.trim();
  const status = (frontmatterStatus || bulletStatus || "completed").toLowerCase();

  const outcome = extractSectionLines(content, "Outcome Hypothesis").join(" ").trim();
  const evidenceLines = extractSectionLines(content, "Evidence");
  const pendingChecklist = extractSectionLines(content, "Checklist").filter((line) =>
    line.startsWith("- [ ]")
  );
  const nextLines = extractSectionLines(content, "Next").filter(
    (line) =>
      !line.toLowerCase().includes("ready for") &&
      !line.toLowerCase().includes("stop immediately")
  );

  const isUnfinished =
    status === "in-progress" || status === "pending" || pendingChecklist.length > 0;
  const pendingItems = isUnfinished ? [...pendingChecklist, ...nextLines] : [];
  const rawBody = content.replace(/^#[^\n]*\n+/, "").trim();

  return {
    fileName,
    datePrefix,
    title,
    status,
    outcome,
    evidenceLines,
    pendingItems,
    isPreCompactedDaily,
    rawBody,
  };
}
