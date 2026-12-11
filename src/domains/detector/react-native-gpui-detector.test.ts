import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { detectProjectContext } from "@/domains/detector/project-detector";
import { scanProjectOnboarding } from "@/domains/harness/scan-project-onboarding";
import { SKILL_CATALOG } from "@/domains/registry/skill-catalog";

export function runReactNativeAndGpuiDetectorTests(): void {
  console.log("▶ Starting verification suite: React Native (NativeWind) & Rust GPUI Detection...");

  const expectedSkillIds = [
    "react-native-architecture",
    "react-native-nativewind",
    "gpui-architecture",
    "gpui-ui-layout",
  ];

  for (const skillId of expectedSkillIds) {
    const entry = SKILL_CATALOG.find((skill) => skill.id === skillId);
    assert.ok(entry, `SKILL_CATALOG must include '${skillId}'`);
    const skillMarkdownPath = join(process.cwd(), "skills", entry.directoryName, "SKILL.md");
    assert.ok(existsSync(skillMarkdownPath), `Skill markdown must exist at ${skillMarkdownPath}`);
  }

  // 1. React Native + Expo + NativeWind (native-only, no react-dom)
  const rnDir = mkdtempSync(join(tmpdir(), "gs-rn-nativewind-"));
  try {
    writeFileSync(
      join(rnDir, "package.json"),
      JSON.stringify({
        name: "rn-mobile-app",
        dependencies: {
          react: "19.0.0",
          "react-native": "0.79.0",
          expo: "53.0.0",
          nativewind: "4.1.23",
        },
      }),
    );

    const rnContext = detectProjectContext(rnDir);
    assert.ok(rnContext.suggestedSkillIds.includes("react-native-architecture"));
    assert.ok(rnContext.suggestedSkillIds.includes("react-native-nativewind"));
    assert.ok(!rnContext.suggestedSkillIds.includes("react-create-page"));
    assert.ok(!rnContext.suggestedSkillIds.includes("modern-web-guidance"));
    assert.ok(rnContext.suggestedAgentProfileIds?.includes("react-native"));
  } finally {
    rmSync(rnDir, { recursive: true, force: true });
  }

  // 2. Pure Rust (no gpui) vs Rust GPUI (Cargo.toml with gpui)
  const rustDir = mkdtempSync(join(tmpdir(), "gs-rust-only-"));
  try {
    writeFileSync(
      join(rustDir, "Cargo.toml"),
      `[package]\nname = "cli_tool"\nversion = "0.1.0"\n[dependencies]\nthiserror = "2.0"\n`,
    );

    const rustContext = detectProjectContext(rustDir);
    assert.ok(rustContext.detectedDependencies.includes("rust"));
    assert.ok(!rustContext.detectedDependencies.includes("gpui"));
    assert.ok(rustContext.suggestedSkillIds.includes("rust-clean"));
    assert.ok(!rustContext.suggestedSkillIds.includes("gpui-architecture"));
    assert.ok(!rustContext.suggestedAgentProfileIds?.includes("rust-gpui"));
  } finally {
    rmSync(rustDir, { recursive: true, force: true });
  }

  const gpuiDir = mkdtempSync(join(tmpdir(), "gs-rust-gpui-"));
  try {
    mkdirSync(join(gpuiDir, "src", "ui"), { recursive: true });
    writeFileSync(
      join(gpuiDir, "Cargo.toml"),
      `[package]\nname = "zed_clone"\nversion = "0.1.0"\n[dependencies]\ngpui = "0.1"\nthiserror = "2.0"\n`,
    );

    const gpuiContext = detectProjectContext(gpuiDir);
    assert.ok(gpuiContext.detectedDependencies.includes("rust"));
    assert.ok(gpuiContext.detectedDependencies.includes("gpui"));
    assert.ok(gpuiContext.suggestedSkillIds.includes("rust-clean"));
    assert.ok(gpuiContext.suggestedSkillIds.includes("gpui-architecture"));
    assert.ok(gpuiContext.suggestedSkillIds.includes("gpui-ui-layout"));
    assert.ok(gpuiContext.suggestedAgentProfileIds?.includes("rust-gpui"));

    const gpuiOnboarding = scanProjectOnboarding(gpuiDir);
    assert.equal(gpuiOnboarding.projectName, "zed_clone");
    assert.equal(gpuiOnboarding.packageManager, "cargo");
    assert.equal(gpuiOnboarding.commands.build, "cargo build");
    assert.equal(gpuiOnboarding.commands.test, "cargo test");
    assert.equal(gpuiOnboarding.commands.lint, "cargo clippy --all-targets -- -D warnings");
  } finally {
    rmSync(gpuiDir, { recursive: true, force: true });
  }

  console.log("  ✔ React Native (NativeWind) & Rust GPUI detection and onboarding tests passed.");
}
