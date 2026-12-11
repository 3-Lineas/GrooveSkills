---
name: gpui-ui-layout
description: GPUI (gpui.rs) UI composition, Render vs RenderOnce, Taffy Flexbox fluent styling, Global custom theme tokens, FocusHandle/Focusable keyboard navigation, uniform_list virtualization, and compact item rows. TRIGGER when building GPUI views, reusable components, themes, key contexts, or virtualized lists.
---

# GPUI UI, Styling & Keyboard-First Layout (`gpui.rs`)

## 1. `Render` vs `RenderOnce`
- **`Render`** (`impl Render for MyView`): Use for stateful views backed by an `Entity<Self>` that own `FocusHandle`, subscriptions, or async `Task`s.
- **`RenderOnce`** (`#[derive(IntoElement)]` + `impl RenderOnce for MyComponent`): Use for stateless, reusable UI primitives (badges, buttons, item rows) that consume `self` and compose cleanly into `.child(...)`.

## 2. Taffy Flexbox & Custom Theme Tokens
- **Fluent Builder**: Compose layouts with `div().flex().flex_col().gap_3().p_4()` powered by GPUI's Taffy Flexbox engine.
- **Custom Theme (`Global`)**: Define explicit `Hsla` / `rgb(0x...)` color tokens in a `Global` theme struct (`cx.global::<AppTheme>()`). Avoid hardcoded magic hex colors scattered across views.
- **Strings**: Use `SharedString` (`"label".into()`) for static or cheaply cloned UI labels to avoid unnecessary `String` allocations on every frame.

## 3. Keyboard-First Focus, Virtualization & Item Rows
- **Focus & Key Context**: Implement `Focusable` (`fn focus_handle(&self, cx: &App) -> FocusHandle`) on interactive views, attach `.key_context("...")` and `.track_focus(&self.focus_handle)`, and handle shortcuts via `.on_action(cx.listener(...))`.
- **Virtualized Lists**: Use `uniform_list` for large collections instead of rendering thousands of `div()` children eagerly.
- **Compact Item Rows**: Present entity lists as compact `div().flex()` / grid `Item` rows (`<= 3` columns, `<= 2` rows, minimal padding) rather than wide multi-column tables.
- See [references/gpui-styling-and-components.md](./references/gpui-styling-and-components.md) for `RenderOnce`, `actions!`, and `uniform_list` examples.
