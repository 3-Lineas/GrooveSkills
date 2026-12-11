# GPUI Core Entities, Async Tasks & `#[gpui::test]` Blueprints

## 1. `Entity<T>` + `cx.spawn` + `background_spawn` Delegating to Pure Domain Action

```rust
use gpui::{Context, Task, WeakEntity};
use crate::actions::billing::fetch_invoices_action;
use crate::types::billing::InvoiceSummary;

pub struct BillingState {
    pub invoices: Vec<InvoiceSummary>,
    pub is_loading: bool,
    load_task: Option<Task<()>>,
}

impl BillingState {
    pub fn refresh(&mut self, cx: &mut Context<Self>) {
        self.is_loading = true;
        cx.notify();

        self.load_task = Some(cx.spawn(async move |view: WeakEntity<Self>, cx| {
            let result = cx
                .background_spawn(async { fetch_invoices_action().await })
                .await;

            let _ = view.update(cx, |this, cx| {
                this.is_loading = false;
                if let Ok(items) = result {
                    this.invoices = items;
                }
                cx.notify();
            });
        }));
    }
}
```

## 2. `#[gpui::test]` with `TestAppContext`

```rust
#[gpui::test]
async fn test_billing_state_updates(cx: &mut gpui::TestAppContext) {
    let entity = cx.new(|_| BillingState {
        invoices: Vec::new(),
        is_loading: false,
        load_task: None,
    });

    entity.update(cx, |state, cx| state.refresh(cx));
    cx.run_until_parked();

    entity.read_with(cx, |state, _| {
        assert!(!state.is_loading);
    });
}
```
