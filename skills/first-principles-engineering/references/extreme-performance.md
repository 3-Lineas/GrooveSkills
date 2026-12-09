# Extreme Performance Engineering (100x Playbook)

**Goal**: Achieve order-of-magnitude speedups through algorithmic and I/O redesign, backed by before/after benchmarks.

---

## 1. The 4-Step Workflow

```text
[1. Profile Baseline] -> [2. Identify Dominant Bottleneck] -> [3. Architectural Redesign] -> [4. Benchmark Receipt]
```

1. **Profile Baseline**: Measure latency (p50/p95/p99), throughput, memory, or query count on realistic data before touching code.
2. **Identify Dominant Bottleneck**: Focus only on the single largest cost center (Amdahl's Law).
3. **Architectural Redesign**: Replace the bottleneck's underlying mechanism rather than micro-tuning syntax.
4. **Benchmark Receipt**: Re-run the exact baseline harness and record before/after numbers under `## Evidence`.

---

## 2. High-Leverage Redesign Patterns

| Bottleneck Class | Symptom | First-Principles Fix |
| :--- | :--- | :--- |
| **Algorithmic (Big-O)** | Nested loops (`O(n^2)`), repeated linear scans | Pre-index with `Map`/`Set`, sort + two-pointer, or interval trees (`O(n)` / `O(n log n)`). |
| **N+1 I/O & Queries** | Sequential `await` inside loops, chatty DB/API calls | Batch queries (`WHERE id IN (...)`), D1 `batch()`, `Promise.all` with bounded concurrency. |
| **Serialization & Copies** | Repeated `JSON.parse`/`stringify`, cloning large payloads | Stream payloads, project only needed columns/fields, avoid intermediate allocations. |
| **Redundant Recomputation** | Recomputing identical pure/read-heavy results | Apply Cache-Aside (`cache.remember`) or memoize per-request context. |
| **Blocking / Contention** | Synchronous heavy work on request thread | Offload to background Queue Workers or streaming pipelines. |

---

## 3. Anti-Patterns to Reject

- Micro-optimizing cold paths (`for` vs `.map`) while leaving N+1 DB queries intact.
- Dropping validation, auth checks, or error handling to shave milliseconds.
- Claiming a speedup without a reproducible before/after measurement.
