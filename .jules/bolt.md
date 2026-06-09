## 2025-06-09 - Client Side Filtering Performance
**Learning:** React re-renders lists rapidly on user keystrokes when filtering client-side. The codebase handles this by debouncing search queries, e.g., in `TechnicianDirectory.tsx`.
**Action:** Always verify if a search query string is being debounced before it hits the `useMemo` computation or trigger backend search APIs.

## 2025-06-09 - Admin Dispatch Board Optimization
**Learning:** `DispatchTab.tsx` performs large filtering when grouping jobs. We can check for potential bottlenecks in `useMemo` for filtering.
**Action:** Investigate list operations inside `DispatchTab.tsx` or similar large component arrays.

## 2025-06-09 - Heavy List Computations
**Learning:** Pre-computing derived list data outside components instead of in `useMemo` where data does not depend on component state or props improves performance. `enrichedMock` in `TechnicianDirectory.tsx` is static but re-evaluated or referenced efficiently. However, in `AnalyticsTab.tsx`, `techCohortData`, `revenueByBuildingData`, `slaTrendData` recompute on filter changes and might be heavy if the dataset is large.
**Action:** Identify O(n^2) nested loop structures inside `useMemo` on potentially large data lists.
