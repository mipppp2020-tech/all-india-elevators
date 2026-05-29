## 2024-05-18 - Missing useMemo on Filter Logic
**Learning:** Found a missing `useMemo` in `src/frontend/src/pages/admin/JobsTab.tsx` where filtering of jobs was running on every render.
**Action:** Always wrap heavy list filtering computations in `useMemo` in React to prevent unnecessary recalculations, especially when multiple filter states and search inputs are involved.
