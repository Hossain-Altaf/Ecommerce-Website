import api from "../axios";

export const fetchDashboardStats = () => api.get("/admin/dashboard").then((r) => r.data);
export const fetchSalesReport = (days = 30) =>
  api.get("/admin/sales", { params: { days } }).then((r) => r.data);
export const fetchTopProducts = () => api.get("/admin/top-products").then((r) => r.data);
export const fetchUsers = () => api.get("/users").then((r) => r.data);
export const updateUserRole = (id, data) => api.put(`/users/${id}`, data).then((r) => r.data);
