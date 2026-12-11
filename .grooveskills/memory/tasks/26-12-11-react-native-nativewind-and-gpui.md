# Task: React Native (NativeWind) & Rust GPUI Skills + Agent Profiles (v1.33.0)

- **Status**: completed
- **Lane**: Lane 2 (Task)

## Outcome Hypothesis
By delivering split `*-architecture` + `*-ui` skills (`react-native-architecture`, `react-native-nativewind`, `gpui-architecture`, `gpui-ui-layout`), updating `agents/react-native.md`, adding `agents/rust-gpui.md`, wiring stack auto-detection (`Cargo.toml` `gpui` + React Native web-skill exclusion), adding Cargo onboarding, and bumping to `v1.33.0`, `pnpm check-types && pnpm test && pnpm build` will pass and `v1.33.0` will be tagged and pushed.

## Checklist
- [x] Create `react-native-architecture` and `react-native-nativewind` skills + references
- [x] Create `gpui-architecture` and `gpui-ui-layout` skills + references
- [x] Update `agents/react-native.md` and create `agents/rust-gpui.md`
- [x] Update `skill-catalog.ts`, `agent-profile-catalog.ts`, `merge-profile-skills.ts`
- [x] Update `detect-dependencies.ts`, `project-detector.ts`, `detect-rust-onboarding.ts`, `scan-project-onboarding.ts`
- [x] Add detector & agent-profile tests, bump `v1.33.0`, update `README.md`, `CHANGELOG.md`, `decisions.md`, `bitacora/`
- [x] Verify `pnpm check-types && pnpm test && pnpm build`, commit, tag `v1.33.0`, and push

## Evidence
- `pnpm check-types && pnpm test && pnpm build`: PASS (all suites including `React Native (NativeWind) & Rust GPUI Detection` and `Specialized Agent Profiles` passed).
