---
name: gpui-architecture
description: GPUI (gpui.rs) Rust desktop application architecture: Application/Window lifecycle, Entity<T> state & EventEmitter, Subscription management, cx.spawn + background_spawn async tasks, pure Domain Actions (decoupled from GPUI) vs GPUI actions!/KeyBinding, and #[gpui::test] / VisualTestContext testing. TRIGGER when building or refactoring GPUI Rust apps, entities, async tasks, keybindings, or GPUI tests.
---

# GPUI Architecture (`gpui.rs`)

Canonical architectural standard for **GPUI (`gpui.rs`) + Rust 2024** desktop applications, pairing with `rust-clean` and `gpui-ui-layout`.

## 1. Domain-Within-Layer Directory Taxonomy
Organize `src/` by `{domain}` subfolders inside strict technical layers (zero `mod.rs` barrel files, `crate::...` imports, `<200` lines/file, 1 public symbol/file):
- `src/types/{domain}/` — Newtypes, domain DTOs, and algebraic state enums.
- `src/errors/{domain}/` — Typed `thiserror::Error` domain failures.
- `src/adapters/{domain}/` — External I/O, database, or HTTP clients (100% decoupled from GPUI).
- `src/actions/{domain}/` — Pure atomic Domain Actions (max 1 DB/I/O call per Action, 100% decoupled from GPUI `Context`).
- `src/state/{domain}/` — GPUI `Entity<T>` models, `EventEmitter<E>` events, and `Global` state structs.
- `src/ui/{domain}/` — Thin `Render` views, `RenderOnce` components, and GPUI keyboard `actions!` / `KeyBinding` handlers.

## 2. Core GPUI State & Lifecycle Rules
- **App & Window**: Bootstrap via `Application::new().run(|cx| { ... })` and open windows via `cx.open_window(...)`.
- **`Entity<T>` & Selective Re-renders**: Store reactive state in plain Rust structs wrapped in `Entity<T>` (`cx.new(|cx| ...)`). Mutate via `.update(cx, |this, cx| { ... cx.notify(); })` so GPUI re-renders only dependent views.
- **`EventEmitter<E>` & `Subscription`**: Emit typed domain events with `cx.emit(...)`. Store `Subscription` handles returned by `cx.observe` / `cx.subscribe` inside the owning struct (or `.detach()` only for app-lifetime listeners).
- **Pure Domain Actions vs GPUI Actions**:
  - **Domain Actions** (`src/actions/{domain}/`) are pure Rust functions taking `&impl Adapter` and returning `Result<T, DomainError>`.
  - **GPUI Actions** (`actions!(namespace, [Save, Close])` or `#[derive(Action)]`) are keyboard/menu dispatchers bound via `cx.bind_keys([...])` and handled in `.on_action(cx.listener(...))`.

## 3. Non-Blocking Async Tasks & Testing
- **Foreground vs Background**: Run I/O or CPU work on `cx.background_executor().spawn(...)` / `cx.background_spawn(...)` and apply state updates on the foreground `cx.spawn(async move |mut view, cx| ...)`.
- **Task Cancellation**: Store `Task<()>` handles in entity state when tasks should cancel on drop/replacement. Never `.unwrap()` on `WeakEntity::update`; handle stale views gracefully (`let Ok(...) = ... else { return; };`).
- **Testing**:
  - Test pure Domain Actions with standard `#[test]` + in-memory fakes.
  - Test GPUI views, `Entity<T>` updates, and action dispatch with `#[gpui::test]` (`TestAppContext`, `VisualTestContext`, `cx.run_until_parked()`).
- See [references/gpui-core-entities-and-async.md](./references/gpui-core-entities-and-async.md) for concrete Rust blueprints.
