import api from "./client";

// GET /categories also returns categories the admin switched off, so hide
// inactive ones here.
export const getCategories = async () => {
  const response = await api.get("/categories");
  return response.data.categories.filter((category) => category.isActive !== false);
};

export const getCategoryById = async (categoryId) => {
  const response = await api.get(`/categories/${categoryId}`);
  return response.data.category;
};

export const getCategoryProducts = async (categoryId) => {
  const response = await api.get(`/categories/${categoryId}/products`);
  return response.data.products;
};
