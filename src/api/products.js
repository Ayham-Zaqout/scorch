import api from "./client";

// The storefront only ever shows orderable products. The backend's GET /products
// returns unavailable ones too (the dashboard needs them), so ask for
// `available=true` explicitly instead of filtering after the fact.
export const getProducts = async (params = {}) => {
  const response = await api.get("/products", {
    params: { available: true, ...params },
  });
  return response.data.products;
};

export const getProductBySlug = async (slug) => {
  const response = await api.get(`/products/${encodeURIComponent(slug)}`);
  return response.data.product;
};

export const getFeaturedProducts = async () => getProducts({ featured: true });
