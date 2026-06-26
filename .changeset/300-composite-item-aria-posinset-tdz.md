---
"@ariakit/react-components": patch
---

Fixed [`CompositeItem`](https://ariakit.com/reference/composite-item) crashing with `Cannot access 'rowId' before initialization` when a parent [`CompositeRow`](https://ariakit.com/reference/composite-row) forwards `aria-posinset`/`aria-setsize` (the prop shape `CompositeRenderer` emits when virtualizing grids).
