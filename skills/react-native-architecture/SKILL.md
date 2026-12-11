---
name: react-native-architecture
description: Clean React Native / Expo (Expo Router) architecture with TypeScript, atomic Actions (1 API/storage call per Action), @3lineas/groovepack integration, Valibot boundary validation, expo-secure-store for secrets, Zustand atomic stores, and unit/component testing. TRIGGER when building or refactoring React Native / Expo apps, routes, actions, stores, or native storage adapters.
---

# React Native & Expo Architecture

## 1. Domain-Within-Layer Directory Taxonomy
Organize `src/` and `app/` by `{domain}` subfolders inside strict technical layers (zero barrel files, `<200` lines per file, 1 public export per file):
- `app/` — Thin Expo Router screens, layouts (`_layout.tsx`), and typed route groups.
- `src/types/{domain}/` — Isolated domain types and DTOs (inline types allowed **only** for component `Props`).
- `src/schemas/{domain}/` — Valibot (`* as v from "valibot"`) boundary schemas for forms, API payloads, and deep links.
- `src/adapters/{domain}/` — Native platform wrappers (`expo-secure-store`, push notifications, biometrics, camera).
- `src/actions/{domain}/` — Atomic use-case operations (max 1 API/storage call per Action, zero UI/hook coupling).
- `src/stores/{domain}/` — Atomic, typed Zustand stores for client-side global state.
- `src/hooks/{domain}/` — Interactive domain hooks coordinating Actions + `@3lineas/groovepack/api-toast`.
- `src/components/{domain}/` — Pure, declarative UI components styled with NativeWind.

## 2. Routing & Boundary Security
- **Expo Router**: Use typed routes, declarative `<Stack>` / `<Tabs>` layouts, and explicit auth redirect guards in root/group `_layout.tsx`.
- **Secrets & Tokens**: Store auth tokens, refresh tokens, and sensitive keys **exclusively** in `expo-secure-store` (never `AsyncStorage` or plain MMKV).
- **Boundary Validation**: Validate all form inputs, deep-link params, and external API responses with **Valibot**.
- **GroovePack Integration**: Use `@3lineas/groovepack/errors` (`createAppError` / `AppError`), `@3lineas/groovepack/api` (`apiAction`), `@3lineas/groovepack/pipeline`, and `@3lineas/groovepack/logger`.

## 3. State, Lifecycle & Testing
- **Zero `useEffect` for Derived State**: Compute derived values inline with `const` during render; run side effects in event handlers.
- **Explicit Offline & Permission States**: Handle network unavailability and OS permission denials with empathetic UX copy (`ux-writing`).
- **Testing**: Test pure Actions, Valibot schemas, and Zustand stores with Vitest using in-memory fakes for `expo-secure-store` and HTTP clients.
- See [references/expo-router-actions-and-mobile-ux.md](./references/expo-router-actions-and-mobile-ux.md) for end-to-end blueprints.
