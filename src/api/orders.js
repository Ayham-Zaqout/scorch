import api from "./client";

export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data.order;
};

export const getOrderById = async (orderId) => {
  const response = await api.get(`/orders/${orderId}`);
  return response.data.order;
};

export const trackOrderByNumber = async (orderNumber) => {
  const response = await api.get(
    `/orders/track/${encodeURIComponent(orderNumber)}`,
  );
  return response.data.order;
};
