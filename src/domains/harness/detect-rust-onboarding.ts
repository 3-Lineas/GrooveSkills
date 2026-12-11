import { existsSync } from "node:fs";
import { join } from "node:path";

export function detectRustCommands(targetPath: string): Record<string, string> {
  if (!existsSync(join(targetPath, "Cargo.toml"))) {
    return {};
  }

  return {
    build: "cargo build",
    dev: "cargo run",
    test: "cargo test",
    lint: "cargo clippy --all-targets -- -D warnings",
  };
}
