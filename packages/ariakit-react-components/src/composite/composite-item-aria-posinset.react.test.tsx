import { q } from "@ariakit/test";
import { render } from "@ariakit/test/react";
import { expect, test } from "vitest";
import { CompositeItem } from "./composite-item.tsx";
import { CompositeProvider } from "./composite-provider.tsx";
import { CompositeRow } from "./composite-row.tsx";
import { Composite } from "./composite.tsx";

// Regression test for https://github.com/ariakit/ariakit/issues/6334
// A `CompositeRow` that forwards `aria-posinset`/`aria-setsize` (the prop shape
// `CompositeRenderer` emits when virtualizing grids) used to crash every nested
// `CompositeItem` with `ReferenceError: Cannot access 'rowId' before
// initialization` once the items registered in the store.
test("CompositeRow with aria-posinset renders items without crashing", async () => {
  await render(
    <CompositeProvider>
      <Composite aria-label="grid">
        <CompositeRow aria-posinset={1} aria-setsize={2}>
          <CompositeItem>Item 1</CompositeItem>
          <CompositeItem>Item 2</CompositeItem>
        </CompositeRow>
      </Composite>
    </CompositeProvider>,
  );

  expect(q.text("Item 1")).toBeTruthy();
  expect(q.text("Item 2")).toBeTruthy();
});
