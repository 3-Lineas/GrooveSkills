---
name: tauri-architecture
description: Tauri v2 Rust backend architecture: thin #[tauri::command] controllers delegating to pure atomic Actions, sanitized thiserror IPC errors, managed State with tokio RwLock/Mutex, Channels for streaming, Emitter events, least-privilege Capabilities ACL, and official v2 plugins. TRIGGER when building or modifying Tauri v2 apps (src-tauri/, tauri.conf.json, Cargo.toml with tauri).
---

# Tauri v2 Rust Backend Architecture (`tauri-architecture`)

Canonical backend standard for **Rust 2024 + Tauri v2** desktop applications. Enforces strict Tauri v2 APIs only (zero legacy v1 `allowlist` or `tauri::api`), atomic Rust Actions, sanitized IPC error boundaries, and least-privilege Capabilities.

---

## 1. Golden Architectural Rules (Non-negotiable)

1. **Tauri v2 Exclusively (Zero Legacy v1 APIs)**:
   - Use **Tauri v2** (`src-tauri/capabilities/*.json`, `tauri::ipc::Channel`, `tauri::Emitter`, `tauri-plugin-*`, `tauri::Builder::default().invoke_handler(...)`).
   - Legacy Tauri v1 APIs (`tauri.allowlist`, `tauri::api::*`, `window.emit_all`) are **strictly forbidden**.

2. **Thin `#[tauri::command]` Controllers (Zero God-Commands)**:
   - Commands live in `src-tauri/src/commands/{domain}/{action}.rs`.
   - Validate inputs early with `let-else` guard clauses and delegate business logic/persistence to pure atomic Rust Actions in `src-tauri/src/actions/{domain}/` (max 1 DB/OS/HTTP call per Action).
   - Domain Actions must **never** depend on `tauri::AppHandle`, `tauri::Window`, or `tauri::State`.

3. **Zero `.unwrap()` / `.expect()` & Sanitized IPC Errors**:
   - Production commands and actions must never panic. Propagate errors with `?`.
   - Model failures with `thiserror::Error` enums that log technical details once with `tracing::error!` and serialize **only** courteous, safe user-facing messages (`serde::Serialize`) across the IPC boundary. Never leak OS file paths, stack traces, or raw SQL errors to the WebView.

4. **Async Commands & Managed State Hygiene**:
   - Mark commands that perform file I/O, DB access, or network calls as `async fn` so the main UI thread never blocks.
   - Manage shared state via `app.manage(AppState::new(...))` and access it with `tauri::State<'_, AppState>`.
   - Prefer `tokio::sync::RwLock` / `tokio::sync::Mutex` for async-safe locking. If using `std::sync::Mutex`, handle lock poisoning explicitly without `.unwrap()`.

5. **Least-Privilege Capabilities ACL (`src-tauri/capabilities/`)**:
   - Never grant blanket permissions. Explicitly declare required permissions per window label (`"windows": ["main"]`) in `src-tauri/capabilities/*.json`.
   - Enforce a strict CSP in `src-tauri/tauri.conf.json` and avoid exposing raw filesystem or shell plugins directly to untrusted WebView inputs.

6. **Channels for Streaming, Events for Broadcasts**:
   - Use **`tauri::ipc::Channel<T>`** for ordered, high-throughput streaming from Rust to React (progress updates, log streams, chunked downloads).
   - Use **`Emitter::emit`** for decoupled, multi-listener broadcast notifications (e.g., `sync:completed`, `theme:changed`).

7. **Modern Module Hierarchy & Atomicity**:
   - Zero `mod.rs` barrel files. Use `commands.rs` + `commands/{domain}.rs` + `commands/{domain}/{action}.rs`.
   - Every `.rs` file exports at most one public symbol and stays strictly under **200 lines**.

8. **Decoupled Testing**:
   - Unit-test pure Domain Actions with `cargo test --manifest-path src-tauri/Cargo.toml`.
   - Test command wiring and IPC boundaries with `tauri::test::mock_app` and verify with `cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings`.

---

## 2. Canonical Thin Command Blueprint

```rust
// src-tauri/src/commands/notes/create_note.rs
use crate::actions::notes::insert_note::insert_note_action;
use crate::errors::app_error::AppError;
use crate::state::app_state::AppState;
use crate::types::notes::{CreateNoteInput, NoteRecord};

#[tauri::command]
pub async fn create_note_command(
    input: CreateNoteInput,
    state: tauri::State<'_, AppState>,
) -> Result<NoteRecord, AppError> {
    if input.title.trim().is_empty() {
        return Err(AppError::validation(
            "Por favor, ingresa un título para guardar tu nota.",
        ));
    }

    let pool = state.database_pool();
    insert_note_action(pool, &input).await
}
```

---

## 3. Deep References

- **Commands, State, Channels & Events**: [references/tauri-v2-commands-state-and-channels.md](./references/tauri-v2-commands-state-and-channels.md)
- **Capabilities ACL, CSP & Official v2 Plugins**: [references/tauri-v2-capabilities-and-plugins.md](./references/tauri-v2-capabilities-and-plugins.md)
