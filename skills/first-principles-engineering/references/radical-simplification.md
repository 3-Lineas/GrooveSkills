# Radical Simplification & Subtraction Playbook

**Goal**: Delete dead code, speculative abstractions, and redundant layers while proving 100% behavioral equivalence.

---

## 1. The 4-Step Subtraction Workflow

```text
[1. Contract Snapshot] -> [2. Usage & Dependency Audit] -> [3. Deletion & Collapse] -> [4. Equivalence Proof]
```

1. **Contract Snapshot**: Ensure `check-types`, `test`, and `build` pass before deleting anything.
2. **Usage & Dependency Audit**: Trace actual callers, routes, and exports. Identify code that exists "just in case."
3. **Deletion & Collapse**: Remove unused code and collapse single-use indirection layers.
4. **Equivalence Proof**: Re-run `check-types`, `test`, and `build` (plus contract/route tests) to prove zero regressions.

---

## 2. Prime Subtraction Targets

- **Dead Exports & Orphan Files**: Functions, types, DTOs, or components with zero external callers.
- **Speculative Abstractions**: Interfaces/repositories/factories with only one concrete implementation.
- **Redundant Wrapper Chains**: Pass-through helpers that forward arguments without adding validation, logging, or domain logic.
- **Dead Feature Flags & Legacy Branches**: Expired flags, unreachable fallback branches, and commented-out code.
- **Duplicated Mapping Logic**: Near-identical DTO/entity mappers that can share a single parameterized helper.

---

## 3. Guardrails

- **Preserve Atomicity**: Simplifying does NOT mean merging unrelated functions into >200-line god files. Keep 1 exported function/action per file.
- **Preserve Trust Boundaries**: Never delete auth middleware, input validation, or tenant-isolation checks.
- **Delete in Small, Verifiable Passes**: Remove one subsystem or layer at a time and verify after each pass.
