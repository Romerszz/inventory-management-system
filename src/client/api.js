const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Request failed");
  return data;
}

// Products
export const getProducts = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`/products${query ? `?${query}` : ""}`);
};
export const createProduct = (data) => request("/products", { method: "POST", body: JSON.stringify(data) });
export const updateProduct = (id, data) => request(`/products/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteProduct = (id) => request(`/products/${id}`, { method: "DELETE" });
export const adjustStock = (id, data) => request(`/products/${id}/stock`, { method: "POST", body: JSON.stringify(data) });

// Categories
export const getCategories = () => request("/categories");
export const createCategory = (data) => request("/categories", { method: "POST", body: JSON.stringify(data) });
export const updateCategory = (id, data) => request(`/categories/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteCategory = (id) => request(`/categories/${id}`, { method: "DELETE" });

// Suppliers
export const getSuppliers = () => request("/suppliers");
export const createSupplier = (data) => request("/suppliers", { method: "POST", body: JSON.stringify(data) });
export const updateSupplier = (id, data) => request(`/suppliers/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteSupplier = (id) => request(`/suppliers/${id}`, { method: "DELETE" });

// Dashboard
export const getDashboardStats = () => request("/dashboard/stats");
export const getTransactions = () => request("/dashboard/transactions");
