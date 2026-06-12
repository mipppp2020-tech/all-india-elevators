## 2024-06-12 - [React.memo in large lists]
**Learning:** Found a missing React.memo optimization on the `KanbanCard` component in `DispatchTab.tsx`. Since the Kanban board contains many cards and the state of columns frequently changes on drag-and-drop or status updates, re-rendering the whole board without memoizing individual cards is a performance bottleneck.
**Action:** Always verify if components rendered in long lists or grids inside frequently updating parent components are properly wrapped in `React.memo` (or `memo` from react) to prevent unnecessary re-renders.
