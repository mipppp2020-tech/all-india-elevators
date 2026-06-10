## 2025-02-18 - [Dispatch Board Optimization]
**Learning:** Re-rendering heavy components (Kanban boards with draggable items) on every state update can cause severe frame drops, especially during drag operations.
**Action:** Always memoize individual draggable items (`KanbanCard`) and their containers (`KanbanColumn`) using `React.memo` and ensure props like `onViewJob` are wrapped in `useCallback` to prevent unnecessary re-renders.
