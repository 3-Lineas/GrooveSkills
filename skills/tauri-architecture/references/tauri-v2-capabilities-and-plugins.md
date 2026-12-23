# Tauri v2 Capabilities ACL, CSP & Official Plugins

## 1. Least-Privilege Capability File

Place capability definitions in `src-tauri/capabilities/` and explicitly bind them to window labels:

```json
{
  "$schema": "../gen/schemas/desktop-schema.json",
  "identifier": "main-window-capability",
  "description": "Minimum permissions required by the main desktop window",
  "windows": ["main"],
  "permissions": [
    "core:default",
    "core:event:default",
    "core:window:default",
    "core:app:default"
  ]
}
```

### Security Rules
- Never grant wildcards or `"shell:allow-execute"` without strict command argument allowlists.
- Scope filesystem permissions (`fs:scope`) to explicit app directories (`$APPDATA/*`, `$DOCUMENT/*`) instead of full disk access.
- Create separate capability files for secondary windows (e.g. `settings.json`) so unprivileged views cannot invoke sensitive plugins.

## 2. Content Security Policy (CSP)

Configure a strict CSP in `src-tauri/tauri.conf.json`:

```json
{
  "app": {
    "security": {
      "csp": "default-src 'self'; img-src 'self' asset: https://asset.localhost data:; style-src 'self' 'unsafe-inline'"
    }
  }
}
```

## 3. Official Tauri v2 Plugin Pattern

- Register plugins in `src-tauri/src/lib.rs` via `.plugin(tauri_plugin_<name>::init())`.
- Mirror the JS/TS package (`@tauri-apps/plugin-<name>`) in `package.json`.
- Add only the exact plugin permissions required in `src-tauri/capabilities/default.json`.
- Keep all plugin calls wrapped inside atomic Bridge Actions (`src/actions/<domain>/<action>.action.ts`), never directly inside React components.
