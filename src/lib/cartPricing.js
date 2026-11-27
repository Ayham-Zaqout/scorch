// Reconciles what is saved in the customer's cart (captured at "add to cart"
// time, possibly days ago) with the catalogue the server will price the order
// from. The server is the only authority on price: this only exists so the
// customer sees any difference BEFORE they place the order instead of after.

export const toCents = (value) => Math.round(Number(value || 0) * 100);

// Returns { item, status, notes }:
//  status "ok"          nothing changed
//  status "updated"     price/options changed; `item` carries the new values
//  status "unavailable" cannot be ordered; `item` is the original line
export function reconcileLine(item, product) {
  if (!product || product.isAvailable === false) {
    return { item, status: "unavailable", notes: [`${item.name} is no longer available.`] };
  }

  const options = (product.optionGroups || []).flatMap(({ optionGroup }) =>
    (optionGroup?.options || []).filter((o) => o.isAvailable !== false),
  );

  const notes = [];
  const keptIds = [];
  const keptOptions = [];
  for (const id of item.optionIds || []) {
    const match = options.find((o) => o.id === id);
    if (match) {
      keptIds.push(id);
      keptOptions.push({ option: match.name, modifier: Number(match.priceModifier) || 0 });
    } else {
      const old = (item.selected_options || [])[(item.optionIds || []).indexOf(id)];
      notes.push(`${old?.option || "An option"} is no longer offered for ${item.name} and was removed.`);
    }
  }

  const newUnit = toCents(product.basePrice) + keptOptions.reduce((n, o) => n + toCents(o.modifier), 0);
  const oldUnit = toCents(item.unit_price);
  if (newUnit !== oldUnit) {
    notes.push(
      `${item.name} price changed from $${(oldUnit / 100).toFixed(2)} to $${(newUnit / 100).toFixed(2)}.`,
    );
  }

  if (!notes.length) return { item, status: "ok", notes };

  return {
    item: {
      ...item,
      name: product.name,
      image_url: product.imageUrl || item.image_url,
      unit_price: newUnit / 100,
      optionIds: keptIds,
      selected_options: keptOptions,
    },
    status: "updated",
    notes,
  };
}

export const cartSubtotal = (items) =>
  items.reduce((sum, i) => sum + toCents(i.unit_price) * i.quantity, 0) / 100;
