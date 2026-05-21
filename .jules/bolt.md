## 2026-05-21 - [Memoize Kanban Components]
**Learning:** React Kanban boards can be performance bottlenecks if individual cards and columns are not memoized, as state changes at the top level cause the entire board to re-render.
**Action:** Always consider wrapping highly repetitive components like `KanbanCard` and `KanbanColumn` with `React.memo` to avoid unnecessary re-renders when parent components update.
