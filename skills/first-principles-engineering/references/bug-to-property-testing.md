# Bug-History Property-Based Testing (PBT) Playbook

**Goal**: Convert historical bugs into universal property tests that fuzz across generated inputs and shrink failures to minimal counterexamples.

---

## 1. The 4-Step Workflow

1. **Mine Bug History**: Inspect `git log --grep="fix" --oneline -n 30` or recent bug-fix PRs/commits.
2. **Extract the Universal Invariant**: Ask *"What general rule did this bug violate?"* (not just *"input X should return Y"*).
3. **Write a Property Test**: Generate arbitrary valid/edge-case inputs and assert the invariant holds for all of them.
4. **Lock Deterministic Seeds**: Log/pin failing seeds in CI so any discovered counterexample is 100% reproducible.

---

## 2. Polyglot Property-Testing Recipes

### TypeScript / Vitest (`fast-check`)
```ts
import { describe, it, expect } from "vitest";
import fc from "fast-check";

describe("Discount calculation properties", () => {
  it("never produces a negative total for valid prices and percentages", () => {
    fc.assert(
      fc.property(fc.integer({ min: 0, max: 1_000_000 }), fc.integer({ min: 0, max: 100 }), (cents, percent) => {
        const total = applyDiscount(cents, percent);
        expect(total).toBeGreaterThanOrEqual(0);
        expect(total).toBeLessThanOrEqual(cents);
      })
    );
  });
});
```

### Other Stacks
- **Go**: `pgregory.net/rapid` (`rapid.Check(t, func(t *rapid.T) { ... })`)
- **Python**: `hypothesis` (`@given(st.integers(min_value=0))`)
- **Rust**: `proptest` (`proptest! { #[test] fn prop(...) { ... } }`)
- **Dart**: `glados` (`Glados<int>().test("...", (value) { ... })`)

---

## 3. High-Value Properties to Test

- **Round-Trip**: `decode(encode(x)) === x`
- **Idempotency**: `f(f(x)) === f(x)`
- **Bounds & Conservation**: totals never go negative; sum of parts equals whole.
- **Oracle / Reference**: optimized implementation matches simple brute-force reference for all inputs.
