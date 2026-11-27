import { toCents } from "./cartPricing";

// The backend stores plain decimal amounts without a currency code; the
// restaurant trades in US dollars (see the seeded US locations).
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export const formatPrice = (amount) => usd.format(Number(amount) || 0);

// quantity * unit price without floating-point drift
export const lineTotal = (unitPrice, quantity) => (toCents(unitPrice) * quantity) / 100;

// Normalises a backend product (GET /products, GET /products/:slug).
export const mapProduct = (item) => ({
  id: item.id,
  slug: item.slug,
  name: item.name,
  description: item.description,
  price: Number(item.basePrice) || 0,
  category_id: item.categoryId ?? item.category?.id,
  category_slug: item.category?.slug,
  image_url: item.imageUrl || null,
  calories: item.calories,
  prep_minutes: item.prepMinutes,
  tags: item.tags || [],
  is_available: item.isAvailable !== false,
});

// Opening hours are free-form JSON in the backend: a string, or
// { weekday, weekend }. Returns display lines.
export function hoursLines(openingHours) {
  if (!openingHours) return [];
  if (typeof openingHours === "string") return [openingHours];
  const { weekday, weekend } = openingHours;
  if (weekday && weekend && weekday !== weekend) {
    return [`Mon–Fri ${weekday}`, `Sat–Sun ${weekend}`];
  }
  const single = weekday || weekend;
  return single ? [single] : [];
}

export const apiErrorMessage = (error, fallback) =>
  error?.response?.data?.message || (error?.response ? fallback : "Can't reach the restaurant right now. Check your connection and try again.");
