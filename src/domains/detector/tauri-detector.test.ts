import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { detectProjectContext } from "@/domains/detector/project-detector";
import { scanProjectOnboarding } from "@/domains/harness/scan-project-onboarding";
import { SKILL_CATALOG } from "@/domains/registry/skill-catalog";

export function runTauriDetectorTests(): void {
  console.log("▶ Starting verification suite: Rust + Tauri v2 Detection & Onboarding...");

  const expectedSkillIds = ["tauri-architecture", "tauri-react-ui"];
  for (const skillId of expectedSkillIds) {
    const entry = SKILL_CATALOG.find((skill) => skill.id === skillId);
    assert.ok(entry, `SKILL_CATALOG must include '${skillId}'`);
    const skillMarkdownPath = join(process.cwd(), "skills", entry.directoryName, "SKILL.md");
    assert.ok(existsSync(skillMarkdownPath), `Skill markdown must exist at ${skillMarkdownPath}`);
  }

  const tauriDir = mkdtempSync(join(tmpdir(), "gs-rust-tauri-"));
  try {
    mkdirSync(join(tauriDir, "src-tauri"), { recursive: true });
    writeFileSync(
      join(tauriDir, "package.json"),
      JSON.stringify({
        name: "tauri-desktop-app",
        dependencies: {
          react: "19.0.0",
          "react-dom": "19.0.0",
          "@tauri-apps/api": "^2.0.0",
        },
        devDependencies: {
          "@tauri-apps/cli": "^2.0.0",
        },
        scripts: {
          build: "vite build",
          dev: "vite",
          test: "vitest run",
        },
      }),
    );
    writeFileSync(
      join(tauriDir, "src-tauri", "Cargo.toml"),
      `[package]\nname = "tauri_desktop"\nversion = "0.1.0"\n[dependencies]\ntauri = "2"\n`,
    );
    writeFileSync(
      join(tauriDir, "src-tauri", "tauri.conf.json"),
      JSON.stringify({ productName: "tauri-desktop-app" }),
    );

    const tauriContext = detectProjectContext(tauriDir);
    assert.ok(tauriContext.detectedDependencies.includes("rust"));
    assert.ok(tauriContext.detectedDependencies.includes("tauri"));
    assert.ok(tauriContext.suggestedSkillIds.includes("rust-clean"));
    assert.ok(tauriContext.suggestedSkillIds.includes("tauri-architecture"));
    assert.ok(tauriContext.suggestedSkillIds.includes("tauri-react-ui"));
    assert.ok(!tauriContext.suggestedSkillIds.includes("react-create-page"));
    assert.ok(tauriContext.suggestedAgentProfileIds?.includes("rust-tauri"));

    const tauriOnboarding = scanProjectOnboarding(tauriDir);
    assert.equal(tauriOnboarding.projectName, "tauri-desktop-app");
    assert.equal(
      tauriOnboarding.commands.rustTest,
      "cargo test --manifest-path src-tauri/Cargo.toml",
    );
    assert.equal(
      tauriOnboarding.commands.rustLint,
      "cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings",
    );
  } finally {
    rmSync(tauriDir, { recursive: true, force: true });
  }

  console.log("  ✔ Rust + Tauri v2 detection and onboarding tests passed.");
}
