---
name: tauri-react-ui
description: Tauri v2 + React (Vite) frontend architecture: strict IPC Bridge Actions (invoke + Valibot + apiAction + apiToast), Channel streaming, listen() event hooks with cleanup, mandatory @tanstack/react-virtual for ALL lists, Compact Grid Item Rows, Formisch forms, and Vitest mockIPC testing. TRIGGER when building Tauri v2 + React frontends (replaces react-create-page).
---

# Tauri v2 + React Frontend Architecture (`tauri-react-ui`)

Canonical frontend standard for **Tauri v2 + React 19 + Vite** desktop applications. Replaces `react-create-page` in Tauri repositories and pairs with `tauri-architecture`, `rust-clean`, `react-core`, `react-advanced`, `valibot-validation`, `frontend-design`, and `groovepack-*`.

---

## 1. Golden Architectural Rules (Non-negotiable)

1. **Exclusive Desktop Scope (Replaces `react-create-page`)**:
   - In Tauri v2 repositories, `tauri-react-ui` is the sole page/view architecture standard and automatically excludes `react-create-page` and `nextjs-architecture`.

2. **Strict IPC Communication Flow (Zero Direct `invoke()` in JSX or Hooks)**:
   ```text
   [ Declarative Page: src/pages/<domain>/<domain>-page.tsx ]
          │
          ▼
   [ Domain Hook: use-<domain>-page.ts ] ──► [ apiToast (@3lineas/groovepack/api-toast) ]
          │
          ▼
   [ Bridge Action: src/actions/<domain>/<action>.action.ts ]
          │ (wraps invoke() via apiAction + Valibot boundary schema)
          ▼
   [ @tauri-apps/api/core: invoke() / Channel<T> ]
          │ (Native Tauri v2 IPC)
          ▼
   [ Thin Rust Command: src-tauri/src/commands/<domain>/ ] ──► [ Pure Atomic Actions ]
   ```

3. **STRICT RULE — `@tanstack/react-virtual` for ALL Lists**:
   - Every data/entity list in Tauri + React **MUST** use **`@tanstack/react-virtual`** (`useVirtualizer`).
   - Rendering unvirtualized `.map()` lists or using alternative libraries (`react-window`, `react-virtuoso`) is **strictly forbidden**.
   - Combine `useVirtualizer` with **Compact Grid Item Rows** (`<div>` CSS Grid with `role="list"` / `role="listitem"`, `<= 3` columns, `<= 2` rows, minimal padding — zero HTML `<table>`).

4. **Events & Streaming (`listen()` & `Channel<T>`)**:
   - Encapsulate `listen()` from `@tauri-apps/api/event` inside a dedicated hook (`use-<domain>-events.ts`), always cleaning up the `unlisten` function on unmount.
   - Use `Channel<T>` from `@tauri-apps/api/core` for ordered streaming commands (progress, logs, large datasets).

5. **Atomic Co-location & GroovePack Integration**:
   - Co-locate views in `src/pages/<domain>/{components,hooks,schemas,types}/` with a declarative `<domain>-page.tsx` using early returns (`<Skeleton />` / empty states).
   - Register `groovepack()` from `@3lineas/groovepack/vite` in `vite.config.ts` and configure `GROOVEPACK_LOCALE`.
   - Manage forms with `@formisch/react`, Valibot (`* as v from "valibot"`), and Shadcn UI.
   - Enforce `<200` lines per file, `@/...` path aliases, and zero barrel files (`index.ts`).

6. **Decoupled Testing with `mockIPC`**:
   - Test React pages, hooks, and Bridge Actions in Vitest using `mockIPC` and `clearMocks` from `@tauri-apps/api/mocks` without booting a native WebView.

---

## 2. Deep Reference

- **IPC Bridge Actions, Events, Channels, Virtualized Lists & Vitest `mockIPC`**: [references/tauri-react-ipc-bridge-and-testing.md](./references/tauri-react-ipc-bridge-and-testing.md)
