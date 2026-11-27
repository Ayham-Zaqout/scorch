// Run with: node --test src/lib/cartPricing.test.mjs  (fictional data only)
import test from "node:test";
import assert from "node:assert/strict";
import { reconcileLine, cartSubtotal } from "./cartPricing.js";

const product = {
  name: "Fire Burger",
  basePrice: "9.90",
  isAvailable: true,
  imageUrl: "https://img.example.test/b.png",
  optionGroups: [
    {
      optionGroup: {
        options: [
          { id: "o1", name: "Extra cheese", priceModifier: "1.10", isAvailable: true },
          { id: "o2", name: "Bacon", priceModifier: "2.00", isAvailable: false },
        ],
      },
    },
  ],
};

const line = (over = {}) => ({
  id: "l1", productId: "p1", slug: "fire-burger", name: "Fire Burger", quantity: 2,
  unit_price: 11, optionIds: ["o1"], selected_options: [{ option: "Extra cheese", modifier: 1.1 }], ...over,
});

test("unchanged line stays ok (9.90 + 1.10 = 11.00 with no float drift)", () => {
  assert.equal(reconcileLine(line(), product).status, "ok");
});

test("price change is detected and the new unit price is used", () => {
  const r = reconcileLine(line({ unit_price: 10 }), product);
  assert.equal(r.status, "updated");
  assert.equal(r.item.unit_price, 11);
  assert.match(r.notes[0], /\$10\.00 to \$11\.00/);
});

test("an option that is no longer available is dropped and the price follows", () => {
  const r = reconcileLine(
    line({ unit_price: 11.9, optionIds: ["o1", "o2"], selected_options: [{ option: "Extra cheese", modifier: 1.1 }, { option: "Bacon", modifier: 2 }] }),
    product,
  );
  assert.deepEqual(r.item.optionIds, ["o1"]);
  assert.equal(r.item.unit_price, 11);
  assert.equal(r.status, "updated");
});

test("missing or unavailable product is blocked", () => {
  assert.equal(reconcileLine(line(), null).status, "unavailable");
  assert.equal(reconcileLine(line(), { ...product, isAvailable: false }).status, "unavailable");
});

test("subtotal is summed in cents", () => {
  assert.equal(cartSubtotal([{ unit_price: 0.1, quantity: 3 }, { unit_price: 0.2, quantity: 1 }]), 0.5);
});
