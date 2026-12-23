# Tauri v2 Commands, State, Channels & Events

## 1. Registering Commands & Managed State

Keep `src-tauri/src/lib.rs` slim—delegate setup, state initialization, and handler registration to dedicated modules.

```rust
// src-tauri/src/lib.rs
pub mod actions;
pub mod commands;
pub mod errors;
pub mod state;
pub mod types;

use crate::commands::notes::create_note::create_note_command;
use crate::state::app_state::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let app_state = AppState::new();

    tauri::Builder::default()
        .manage(app_state)
        .invoke_handler(tauri::generate_handler![create_note_command])
        .run(tauri::generate_context!())
        .unwrap_or_else(|startup_error| {
            tracing::error!(error = %startup_error, "Failed to start Tauri runtime");
        });
}
```

## 2. Sanitized `thiserror` IPC Error

Tauri v2 requires command `Err` types to implement `serde::Serialize`. Serialize only safe user-facing messages—never raw OS/SQL diagnostics.

```rust
// src-tauri/src/errors/app_error.rs
use serde::Serialize;
use thiserror::Error;

#[derive(Debug, Error)]
pub enum AppError {
    #[error("validation error: {0}")]
    Validation(String),
    #[error("internal error")]
    Internal {
        user_message: String,
        #[source]
        technical_cause: anyhow::Error,
    },
}

impl AppError {
    pub fn validation(message: impl Into<String>) -> Self {
        Self::Validation(message.into())
    }
}

impl Serialize for AppError {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: serde::Serializer,
    {
        match self {
            Self::Validation(message) => serializer.serialize_str(message),
            Self::Internal { user_message, technical_cause } => {
                tracing::error!(error = %technical_cause, "Sanitized IPC failure");
                serializer.serialize_str(user_message)
            }
        }
    }
}
```

## 3. Streaming with `tauri::ipc::Channel<T>`

Use `Channel<T>` instead of flooding global events when streaming ordered progress or log lines to a specific caller:

```rust
use serde::Serialize;
use tauri::ipc::Channel;

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase", tag = "event", content = "data")]
pub enum SyncProgressEvent {
    Started { total_items: usize },
    Chunk { processed_items: usize },
    Finished,
}

#[tauri::command]
pub async fn run_sync_command(
    on_progress: Channel<SyncProgressEvent>,
) -> Result<(), String> {
    on_progress
        .send(SyncProgressEvent::Started { total_items: 100 })
        .map_err(|_| "No se pudo reportar el progreso de sincronización.".to_string())?;
    on_progress
        .send(SyncProgressEvent::Finished)
        .map_err(|_| "No se pudo finalizar el reporte de sincronización.".to_string())?;
    Ok(())
}
```

## 4. Broadcast Events (`Emitter::emit`)

Use `app_handle.emit("domain:event", payload)` for decoupled notifications that multiple components or windows may observe. Always namespace events (`sync:completed`, `settings:updated`).
