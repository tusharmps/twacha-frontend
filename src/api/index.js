const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// ── Generic fetch helper ──────────────────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `API error ${res.status}`);
  return data;
}

// ── Categories ────────────────────────────────────────────────────────────────
export async function getCategories() {
  const data = await apiFetch("/categories");
  return data.data;
}

export async function getCategoryById(id) {
  const data = await apiFetch(`/categories/${id}`);
  return data.data;
}

export async function createCategory(payload) {
  const data = await apiFetch("/categories", { method: "POST", body: JSON.stringify(payload) });
  return data.data;
}

export async function updateCategory(id, payload) {
  const data = await apiFetch(`/categories/${id}`, { method: "PUT", body: JSON.stringify(payload) });
  return data.data;
}

export async function deleteCategory(id) {
  const data = await apiFetch(`/categories/${id}`, { method: "DELETE" });
  return data;
}

// ── Products ──────────────────────────────────────────────────────────────────
export async function getProducts(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const data = await apiFetch(`/products${qs ? "?" + qs : ""}`);
  return data.data;
}

export async function getProductById(id) {
  const data = await apiFetch(`/products/${id}`);
  return data.data;
}

export async function getProductsByCategory(catId) {
  return getProducts({ category: catId, limit: 50 });
}

export async function createProduct(payload) {
  const data = await apiFetch("/products", { method: "POST", body: JSON.stringify(payload) });
  return data.data;
}

export async function updateProduct(id, payload) {
  const data = await apiFetch(`/products/${id}`, { method: "PUT", body: JSON.stringify(payload) });
  return data.data;
}

export async function deleteProduct(id) {
  const data = await apiFetch(`/products/${id}`, { method: "DELETE" });
  return data;
}

// ── Orders ────────────────────────────────────────────────────────────────────
export async function getOrders(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const data = await apiFetch(`/orders${qs ? "?" + qs : ""}`);
  return data.data;
}

export async function getOrderById(id) {
  const data = await apiFetch(`/orders/${id}`);
  return data.data;
}

export async function createOrder(payload) {
  const data = await apiFetch("/orders", { method: "POST", body: JSON.stringify(payload) });
  return data.data;
}

export async function updateOrderStatus(id, status) {
  const data = await apiFetch(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
  return data.data;
}
