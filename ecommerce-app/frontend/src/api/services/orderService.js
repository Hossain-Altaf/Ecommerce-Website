import api from "../axios";

export const placeOrder = (data) => api.post("/orders", data).then((r) => r.data);
export const fetchMyOrders = () => api.get("/orders/my").then((r) => r.data);
export const fetchOrderById = (id) => api.get(`/orders/${id}`).then((r) => r.data);
export const cancelOrder = (id) => api.put(`/orders/${id}/cancel`).then((r) => r.data);

// Admin
export const fetchAllOrders = (params) => api.get("/orders", { params }).then((r) => r.data);
export const updateOrderStatus = (id, data) => api.put(`/orders/${id}/status`, data).then((r) => r.data);
