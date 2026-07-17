import api from "../axios";

export const fetchProducts = (params) => api.get("/products", { params }).then((r) => r.data);
export const fetchProductById = (id) => api.get(`/products/${id}`).then((r) => r.data);
export const fetchFeaturedProducts = () => api.get("/products/featured/list").then((r) => r.data);
export const fetchProductReviews = (productId) =>
  api.get(`/products/${productId}/reviews`).then((r) => r.data);
export const submitReview = (productId, data) =>
  api.post(`/products/${productId}/reviews`, data).then((r) => r.data);

// Admin
export const createProduct = (formData) =>
  api.post("/products", formData, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
export const updateProduct = (id, formData) =>
  api.put(`/products/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((r) => r.data);

export const fetchMyProducts = () => api.get("/products/mine/list").then((r) => r.data);
