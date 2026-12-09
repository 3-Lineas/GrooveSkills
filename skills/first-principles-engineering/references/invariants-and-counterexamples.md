# Implicit Invariants & Counterexample Hunting Playbook

**Goal**: Surface hidden domain, state, and security assumptions—then either prove them structurally or produce a concrete failing counterexample.

---

## 1. Taxonomy of Implicit Invariants

Audit every domain module against these 6 invariant classes:

1. **Conservation**: Balances, inventory counts, and ledger debits/credits sum to zero.
2. **Monotonicity**: Timestamps, sequence numbers, and version counters never move backward.
3. **Idempotency**: Retrying a webhook, payment, or queue job produces the exact same final state.
4. **State-Machine Transitions**: Only valid transitions occur (e.g., `cancelled` cannot transition to `paid`).
5. **Round-Trip / Normalization**: Canonicalized emails, slugs, or DTOs survive serialize/parse unchanged.
6. **Authorization & Tenant Isolation**: Actor `A` in tenant `T1` can never read or mutate resources in tenant `T2`.

---

## 2. The Verification Ladder

Apply the strongest practical proof for each invariant:

1. **Compile-Time / Type-Level Proofs**: Use discriminated unions, branded types, and `never` exhaustiveness checks so invalid states are unrepresentable.
2. **Runtime Boundary Assertions**: Enforce guard clauses and Valibot schemas at ingress/egress boundaries.
3. **Stateful Model-Based PBT**: Generate random command sequences against a simple in-memory reference model to uncover subtle race or ordering counterexamples.
4. **Counterexample Triage**: Whenever a counterexample is found, convert it into a failing regression test *before* fixing the root cause.
