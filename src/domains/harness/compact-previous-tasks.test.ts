import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
import { compactPreviousTasks } from "@/domains/harness/compact-previous-tasks";
import { InstallTransaction } from "@/domains/fs/install-transaction";

export function runCompactPreviousTasksTests(): void {
  console.log("18. Test compactPreviousTasks (daily & monthly compaction, carry-over, rollback)...");

  const testDir = join(tmpdir(), `grooveskills-compact-tasks-${Date.now()}`);
  mkdirSync(testDir, { recursive: true });

  try {
    writeFileSync(join(testDir, "00-onboarding.md"), "# Onboarding\n");
    writeFileSync(join(testDir, "_template.md"), "# Template\n");
    writeFileSync(
      join(testDir, "26-12-18-active-today.md"),
      "---\nstatus: in-progress\ncreatedAt: 2026-12-18\n---\n# Active Today\n"
    );

    // Previous days in current month (26-12)
    writeFileSync(
      join(testDir, "26-12-16-auth-fix.md"),
      "---\nstatus: completed\n---\n# Auth Fix\n\n## Outcome Hypothesis\nFixed auth.\n\n## Evidence\n- `pnpm test`: PASS\n"
    );
    writeFileSync(
      join(testDir, "26-12-16-ui-grid.md"),
      "---\nstatus: in-progress\n---\n# UI Grid\n\n## Checklist\n- [x] Build grid\n- [ ] Add mobile breakpoint\n\n## Next\n- Finish mobile styles.\n"
    );

    // Previous month (26-11): one pre-compacted daily + one slugged task
    writeFileSync(
      join(testDir, "26-11-05.md"),
      "# Tasks Summary: 2026-11-05\n\n## Legacy Nov Task (`completed`)\n- **Outcome**: Initialized.\n"
    );
    writeFileSync(
      join(testDir, "26-11-12-api-route.md"),
      "---\nstatus: completed\n---\n# API Route\n\n## Outcome Hypothesis\nAdded route.\n\n## Evidence\n- `tsc --noEmit`: 0 errors\n"
    );

    const transaction = new InstallTransaction();
    const results = compactPreviousTasks(testDir, "26-12-18", transaction);

    assert.equal(results.length, 2, "Expected 1 daily group (26-12-16) and 1 monthly group (26-11)");
    assert.ok(existsSync(join(testDir, "26-12-16.md")), "Daily compacted file must exist");
    assert.ok(existsSync(join(testDir, "26-11.md")), "Monthly compacted file must exist");
    assert.ok(!existsSync(join(testDir, "26-12-16-auth-fix.md")), "Source daily task must be deleted");
    assert.ok(!existsSync(join(testDir, "26-12-16-ui-grid.md")), "Source daily task must be deleted");
    assert.ok(!existsSync(join(testDir, "26-11-05.md")), "Source past-month daily file must be deleted");
    assert.ok(!existsSync(join(testDir, "26-11-12-api-route.md")), "Source past-month task must be deleted");

    const dailyContent = readFileSync(join(testDir, "26-12-16.md"), "utf-8");
    assert.ok(dailyContent.includes("# Tasks Summary: 2026-12-16"));
    assert.ok(dailyContent.includes("Auth Fix"));
    assert.ok(dailyContent.includes("Carry-Over (Pending)"));
    assert.ok(dailyContent.includes("Add mobile breakpoint"));

    const monthlyContent = readFileSync(join(testDir, "26-11.md"), "utf-8");
    assert.ok(monthlyContent.includes("# Tasks Summary: 2026-11"));
    assert.ok(monthlyContent.includes("## 2026-11-12"));
    assert.ok(monthlyContent.includes("## 2026-11-05"));
    assert.ok(monthlyContent.includes("API Route"));
    assert.ok(monthlyContent.includes("Legacy Nov Task"));

    const remainingFiles = readdirSync(testDir).sort();
    assert.deepEqual(remainingFiles, [
      "00-onboarding.md",
      "26-11.md",
      "26-12-16.md",
      "26-12-18-active-today.md",
      "_template.md",
    ]);

    // Verify full rollback restores deleted files and removes compacted files
    const rollbackReport = transaction.rollback();
    assert.equal(rollbackReport.isClean, true, "Rollback must be clean");
    assert.ok(existsSync(join(testDir, "26-12-16-auth-fix.md")), "Rollback must restore deleted task");
    assert.ok(existsSync(join(testDir, "26-11-05.md")), "Rollback must restore deleted monthly daily file");
    assert.ok(!existsSync(join(testDir, "26-12-16.md")), "Rollback must remove newly created daily summary");
    assert.ok(!existsSync(join(testDir, "26-11.md")), "Rollback must remove newly created monthly summary");

    console.log("  ✔ compactPreviousTasks compacted daily & monthly tasks with carry-over and clean rollback.");
  } finally {
    rmSync(testDir, { recursive: true, force: true });
  }
}
