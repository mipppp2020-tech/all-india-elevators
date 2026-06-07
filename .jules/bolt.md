## 2026-06-07 - [Memoize Filtered Lists in Dispatch Tab]
**Learning:** Found an instance where a large list of jobs (`boardJobs`) was being filtered on every render without memoization in `src/frontend/src/pages/admin/DispatchTab.tsx`. This can become a performance bottleneck due to frequent re-renders caused by state updates like drag-and-drop interactions.
**Action:** Always check array operations (like `.filter` and `.map`) inside React components to ensure they are wrapped in `useMemo` if the array is large or the component re-renders frequently.
