## 2025-01-24 - O(n²) Nested Array Filtering Anti-Pattern in Derived Data
**Learning:** The frontend often enriches lists (like `technicians`) by iteratively mapping over them and, for each item, filtering a large global array (like `jobs`) multiple times to calculate aggregates (e.g., `getEarningsYTD`, `getLastTenJobs`). This creates a hidden O(n²) bottleneck.
**Action:** Always look for O(n²) filtering operations in `useMemo` hooks or `enrich` functions. Group related data into `Map` lookups (O(1)) ahead of time to make these list enrichments O(n).
