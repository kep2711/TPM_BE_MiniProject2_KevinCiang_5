// SERVICE: satu-satunya file yang berbicara dengan backend
const API_BASE = "http://localhost:3000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(API_BASE + path, {
      ...(options.body && { headers: { "Content-Type": "application/json" } }),
      ...options,
    });
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.",
    );
  }

  if (response.status === 204) return null; // DELETE sukses: tidak ada body

  const result = await response.json();
  if (!response.ok) {
    const detail = result.errors ? ": " + result.errors.join(", ") : "";
    throw new Error((result.message || `HTTP ${response.status}`) + detail);
  }
  return result;
}

const send = (method, path, body) =>
  request(path, { method, ...(body && { body: JSON.stringify(body) }) });

// ---------- Category ----------
export const getCategories = async () => (await request("/categories")).data;
export const createCategory = (body) => send("POST", "/categories", body);
export const updateCategory = (id, body) =>
  send("PATCH", `/categories/${id}`, body);
export const deleteCategory = (id) => send("DELETE", `/categories/${id}`);

// ---------- Menu (Item) ----------
export const getMenu = async ({
  search = "",
  categoryId = "",
  sortBy = "name",
  sortOrder = "asc",
  page = 1,
  pageSize = 6,
} = {}) => {
  const params = new URLSearchParams({ sortBy, sortOrder, page, pageSize });
  if (search) params.set("search", search);
  if (categoryId) params.set("categoryId", categoryId);
  const result = await request(`/items?${params}`);
  return { items: result.data, metadata: result.metadata };
};
export const createMenu = (body) => send("POST", "/items", body);
export const updateMenu = (id, body) => send("PATCH", `/items/${id}`, body);
export const deleteMenu = (id) => send("DELETE", `/items/${id}`);
