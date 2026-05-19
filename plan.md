1. **Identify the Bottleneck**: In `src/frontend/src/pages/admin/OverviewTab.tsx`, `adaptedKPIs`, `normalizedJobs`, `kpiCards`, and `commissionData` are re-calculated on every render, which is triggered every 3 seconds by the `liveOffset` state update.
2. **Implement Optimization**: Wrap `adaptedKPIs`, `normalizedJobs`, `kpiCards`, and `commissionData` in `useMemo` hooks.
3. **Write pre-commit checks**: Run `pnpm lint` and `pnpm test` (or the `biome check src` equivalent) and document the changes before calling submit.
