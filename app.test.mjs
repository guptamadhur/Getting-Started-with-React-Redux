import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

test("Cart quantity and deletion", async (t) => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { default: reduce } = await server.ssrLoadModule(
    "/src/redux/reducers/productReducer.js",
  );
  const original = [{ id: 1, quantity: 0 }];
  const product = { id: 1, quantity: 1 };
  const cart = reduce(original, { type: "ADD_QUANTITY_SUCCESS", product });
  assert.equal(original[0].quantity, 0);
  assert.deepEqual(cart, [product]);
  assert.deepEqual(
    reduce(cart, { type: "REMOVE_QUANTITY_SUCCESS", product: original[0] }),
    original,
  );
  assert.deepEqual(
    reduce(cart, { type: "DELETE_PRODUCT_OPTIMISTIC", product }),
    [],
  );
});
