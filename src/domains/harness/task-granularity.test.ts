import { strictEqual, ok } from "node:assert";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseTaskGranularity } from "@/domains/harness/parse-task-granularity";
import { buildAgentHarnessBlock } from "@/domains/harness/build-agent-harness-block";
import { buildTaskTemplate } from "@/domains/harness/harness-templates";
import { writeProjectConfig } from "@/domains/harness/write-project-config";
import { detectProjectContext } from "@/domains/detector/project-detector";
import { buildProjectStatusReport } from "@/domains/ui/render-project-status";
import { upsertAgentInstructions } from "@/domains/harness/upsert-agent-instructions";
import { installSkills } from "@/domains/installer/install-orchestrator";

export async function runTaskGranularityTests(): Promise<void> {
  console.log("▶ Starting verification suite: Task Granularity (standard / atomic-fast)...");

  // 1. Valibot parser validation
  strictEqual(parseTaskGranularity("standard"), "standard");
  strictEqual(parseTaskGranularity("atomic-fast"), "atomic-fast");
  strictEqual(parseTaskGranularity("invalid"), undefined);
  strictEqual(parseTaskGranularity(""), undefined);
  strictEqual(parseTaskGranularity(undefined), undefined);
  strictEqual(parseTaskGranularity(null), undefined);

  // 2. Conditional directive in buildAgentHarnessBlock
  const standardBlock = buildAgentHarnessBlock("es", "1.35.0", "es", "standard");
  strictEqual(
    standardBlock.includes('Atomic Executor Tasks (`taskGranularity: "atomic-fast"`)'),
    false,
    "Standard harness block must omit atomic-fast directive"
  );

  const atomicBlock = buildAgentHarnessBlock("es", "1.35.0", "es", "atomic-fast");
  ok(atomicBlock.includes('Atomic Executor Tasks (`taskGranularity: "atomic-fast"`)'));
  ok(atomicBlock.includes("Target Files:"));
  ok(atomicBlock.includes("Contract / Input-Output:"));
  ok(atomicBlock.includes("Relevant Skills:"));
  ok(atomicBlock.includes("Verification Command:"));
  ok(atomicBlock.includes("clean session"));

  // 3. Task template generation
  const standardTemplate = buildTaskTemplate("standard");
  ok(standardTemplate.includes("## Checklist"));
  strictEqual(standardTemplate.includes("## Atomic Subtasks"), false);

  const atomicTemplate = buildTaskTemplate("atomic-fast");
  ok(atomicTemplate.includes("## Atomic Subtasks (Clean-Session Execution)"));
  ok(atomicTemplate.includes("**Target Files:**"));
  ok(atomicTemplate.includes("**Contract / Input-Output:**"));
  ok(atomicTemplate.includes("**Relevant Skills:**"));
  ok(atomicTemplate.includes("**Verification Command:**"));

  const testDirectory = mkdtempSync(join(tmpdir(), "grooveskills-granularity-test-"));
  try {
    const dotGroove = join(testDirectory, ".grooveskills");
    const dotMemory = join(dotGroove, "memory");
    mkdirSync(dotMemory, { recursive: true });
    writeFileSync(join(dotMemory, "context.md"), "# Mock context\n");

    // 4. Backward compatibility: legacy config without taskGranularity
    const configPath = join(dotGroove, "config.json");
    writeFileSync(
      configPath,
      JSON.stringify(
        {
          version: "1.34.1",
          harness: true,
          language: "es",
          agents: ["antigravity"],
          skills: ["odd-ai"],
        },
        null,
        2
      )
    );

    const legacyContext = detectProjectContext(testDirectory);
    strictEqual(legacyContext.configuredTaskGranularity, undefined);
    const legacyStatus = buildProjectStatusReport(legacyContext, "1.35.0");
    strictEqual(legacyStatus.taskGranularity, "standard");

    // 5. Persist atomic-fast and preserve when omitted on update
    writeProjectConfig(
      testDirectory,
      ["odd-ai"],
      ["antigravity"],
      true,
      "es",
      undefined,
      [],
      [],
      [],
      "es",
      "atomic-fast"
    );

    const afterSet = detectProjectContext(testDirectory);
    strictEqual(afterSet.configuredTaskGranularity, "atomic-fast");
    strictEqual(buildProjectStatusReport(afterSet, "1.35.0").taskGranularity, "atomic-fast");

    writeProjectConfig(
      testDirectory,
      ["best-practices"],
      ["antigravity"],
      true,
      "es",
      undefined,
      [],
      [],
      [],
      "es"
    );

    const afterPreservedUpdate = detectProjectContext(testDirectory);
    strictEqual(afterPreservedUpdate.configuredTaskGranularity, "atomic-fast");

    // 6. Explicit update overrides config.json
    writeProjectConfig(
      testDirectory,
      ["best-practices"],
      ["antigravity"],
      true,
      "es",
      undefined,
      [],
      [],
      [],
      "es",
      "standard"
    );
    strictEqual(detectProjectContext(testDirectory).configuredTaskGranularity, "standard");

    // 7. upsertAgentInstructions writes directive into AGENTS.md and CLAUDE.md
    upsertAgentInstructions(
      testDirectory,
      ["antigravity", "claude"],
      "es",
      undefined,
      "es",
      "atomic-fast"
    );
    const agentsMd = readFileSync(join(testDirectory, "AGENTS.md"), "utf-8");
    const claudeMd = readFileSync(join(testDirectory, "CLAUDE.md"), "utf-8");
    ok(agentsMd.includes("Atomic Executor Tasks"));
    ok(claudeMd.includes("Atomic Executor Tasks"));

    // 8. installSkills updates _template.md when taskGranularity changes
    await installSkills({
      targetPath: testDirectory,
      selectedSkillIds: ["odd-ai"],
      selectedAgents: ["antigravity"],
      forceOverwrite: true,
      enableHarness: true,
      taskGranularity: "atomic-fast",
    });
    const templateContent = readFileSync(
      join(dotMemory, "tasks", "_template.md"),
      "utf-8"
    );
    ok(templateContent.includes("## Atomic Subtasks (Clean-Session Execution)"));

    const persistedConfig = JSON.parse(readFileSync(configPath, "utf-8")) as {
      taskGranularity?: string;
    };
    strictEqual(persistedConfig.taskGranularity, "atomic-fast");

    console.log("  ✔ All task granularity tests passed.");
  } finally {
    rmSync(testDirectory, { recursive: true, force: true });
  }
}
