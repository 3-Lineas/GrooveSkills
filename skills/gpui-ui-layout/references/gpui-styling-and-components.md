# GPUI `RenderOnce`, `actions!` & `uniform_list` Blueprints

## 1. Stateless `RenderOnce` Component

```rust
use gpui::{div, prelude::*, rgb, App, IntoElement, SharedString, Window};

#[derive(IntoElement)]
pub struct StatusBadge {
    label: SharedString,
}

impl StatusBadge {
    pub fn new(label: impl Into<SharedString>) -> Self {
        Self { label: label.into() }
    }
}

impl RenderOnce for StatusBadge {
    fn render(self, _window: &mut Window, _cx: &mut App) -> impl IntoElement {
        div()
            .px_2()
            .py_1()
            .rounded_md()
            .bg(rgb(0x1e293b))
            .text_color(rgb(0xf8fafc))
            .text_xs()
            .child(self.label)
    }
}
```

## 2. Keyboard `actions!` & `FocusHandle`

```rust
use gpui::{actions, div, prelude::*, Context, FocusHandle, Focusable, KeyBinding, Window};

actions!(workspace, [SaveItem]);

pub fn register_workspace_bindings(cx: &mut gpui::App) {
    cx.bind_keys([KeyBinding::new("cmd-s", SaveItem, Some("Workspace"))]);
}
```
