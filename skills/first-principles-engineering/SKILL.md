---
name: first-principles-engineering
description: Disciplined protocols for extreme performance redesigns (100x), radical codebase simplification, bug-history property-based testing, and implicit invariant proofs/counterexamples. TRIGGER when optimizing bottlenecks, deleting/simplifying large codebases, converting bugs into property tests, or proving domain/security invariants.
---

# First-Principles Engineering

High-leverage engineering protocols that turn ambitious, "delusional" prompts into **empirically verified** outcomes without sacrificing correctness, security, or maintainability.

---

## 1. The Delusional-to-Disciplined Protocol

Every extreme goal MUST follow this 4-step contract:

1. **Declare an ODD Outcome Hypothesis**: State the measurable target (latency, throughput, LOC/complexity reduction, or invariant) before editing.
2. **Capture a Baseline**: Measure current performance, test coverage, or behavioral contract first.
3. **Apply First-Principles Redesign**: Attack root causes (Big-O, I/O round-trips, redundant abstractions, missing invariants) rather than local micro-tweaks.
4. **Deliver Empirical Evidence**: Prove the result with before/after benchmarks, passing equivalence tests, deterministic property-test seeds, or formal/type-level proofs.

---

## 2. Non-Negotiable Guardrails

- **Zero Weakened Contracts**: Never silence types (`as any`), skip/relax tests, or bypass auth/tenant boundaries to hit a speed or deletion target.
- **Preserve GrooveSkills Atomicity**: Keep files `<200` lines, 1 exported function/method/schema per file, zero barrel files, and descriptive naming.
- **No Speculative Micro-Optimization**: Do not optimize cold paths without a profiler or baseline measurement.

---

## 3. Modular Reference Matrix

Load the relevant playbook on demand:

| Goal / Trigger | Playbook |
| :--- | :--- |
| **"Make this 100x faster"** — Algorithmic complexity, N+1 queries, serialization, memory, concurrency | `./references/extreme-performance.md` |
| **"Delete half the codebase without breaking anything"** — Dead code, speculative abstractions, wrapper collapse | `./references/radical-simplification.md` |
| **"Turn every bug we've ever fixed into a property test"** — Git-history mining, universal properties, shrinking | `./references/bug-to-property-testing.md` |
| **"Find all implicit invariants, formally prove them or find counterexamples"** — Invariant taxonomy, type proofs, stateful PBT | `./references/invariants-and-counterexamples.md` |
