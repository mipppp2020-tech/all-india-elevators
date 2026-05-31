## 2024-06-03 - UseMemo missing in many frontend list views
**Learning:** Found multiple instances where large data arrays from API calls are mapped, filtered, or aggregated on every render without useMemo. E.g. TechnicianDirectory map functions, JobsTab mock vs live merges. This can cause high overhead during UI updates as arrays with > 1000 items are re-mapped.
**Action:** When filtering/mapping arrays, ensure useMemo is used. Also extracted local objects to useMemo so that the reference is stable and avoids unnecessary component re-renders.
