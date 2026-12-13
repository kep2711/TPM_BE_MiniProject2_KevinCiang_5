import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getMenu,
  createMenu,
  updateMenu,
  deleteMenu,
} from "./src/services/api.js";
import {
  displayMenu,
  clearMenu,
  displayMessage,
  fillCategorySelect,
  displayCategories,
  displayPagination,
} from "./src/ui/render.js";

const $ = (id) => document.getElementById(id);
const searchInput = $("search-input");
const filterCategory = $("filter-category");
const sortSelect = $("sort-select");
const menuList = $("menu-list");
const pagination = $("pagination");
const categoryList = $("category-list");
const categoryForm = $("category-form");
const cName = $("c-name");
const cDesc = $("c-desc");
const form = $("menu-form");
const formTitle = $("form-title");
const fName = $("f-name");
const fPrice = $("f-price");
const fCategory = $("f-category");
const fImage = $("f-image");
const fDesc = $("f-desc");
const cancelButton = $("f-cancel");

const PAGE_SIZE = 6;
let page = 1;
let categories = [];
let currentMenu = [];
let editingId = null;

const loadCategories = async () => {
  categories = await getCategories();
  displayCategories(categories);
  fillCategorySelect(filterCategory, categories, "Semua kategori");
  fillCategorySelect(fCategory, categories, "Pilih kategori");
};

const loadMenu = async () => {
  const [sortBy, sortOrder] = sortSelect.value.split(":");
  const { items, metadata } = await getMenu({
    search: searchInput.value.trim(),
    categoryId: filterCategory.value,
    sortBy,
    sortOrder,
    page,
    pageSize: PAGE_SIZE,
  });

  if (items.length === 0 && page > 1) {
    page = Math.max(metadata.totalPages, 1);
    return loadMenu();
  }
  currentMenu = items;
  displayMenu(items);
  displayPagination(metadata);
};

const refreshMenu = async () => {
  displayMessage("Memuat menu...");
  try {
    await loadMenu();
    displayMessage("");
  } catch (error) {
    clearMenu();
    displayPagination(null);
    displayMessage("Gagal memuat menu: " + error.message, true);
  }
};

const mutate = async (loadingText, action, successText) => {
  displayMessage(loadingText);
  try {
    await action();
    await loadCategories();
    await loadMenu();
    displayMessage(successText);
  } catch (error) {
    displayMessage(error.message, true);
  }
};

const resetForm = () => {
  editingId = null;
  form.reset();
  formTitle.textContent = "Tambah Menu";
  cancelButton.hidden = true;
};

let timer;
searchInput.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    page = 1;
    refreshMenu();
  }, 400);
});
filterCategory.addEventListener("change", () => {
  page = 1;
  refreshMenu();
});
sortSelect.addEventListener("change", () => {
  page = 1;
  refreshMenu();
});

pagination.addEventListener("click", (event) => {
  const { action } = event.target.dataset;
  if (action === "prev") page -= 1;
  else if (action === "next") page += 1;
  else return;
  refreshMenu();
});

categoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  mutate(
    "Menyimpan kategori...",
    async () => {
      await createCategory({
        name: cName.value.trim(),
        description: cDesc.value.trim() || null,
      });
      categoryForm.reset();
    },
    "Kategori berhasil ditambahkan.",
  );
});

categoryList.addEventListener("click", (event) => {
  const { action, id } = event.target.dataset;
  const category = categories.find((c) => c.id === Number(id));
  if (!category) return;

  if (action === "edit-category") {
    const name = prompt("Nama baru kategori:", category.name);
    if (name === null || !name.trim()) return;
    mutate(
      "Memperbarui kategori...",
      () => updateCategory(category.id, { name: name.trim() }),
      "Kategori berhasil diperbarui.",
    );
  }

  if (
    action === "delete-category" &&
    confirm(`Hapus kategori "${category.name}"?`)
  ) {
    mutate(
      "Menghapus kategori...",
      () => deleteCategory(category.id),
      "Kategori berhasil dihapus.",
    );
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const body = {
    name: fName.value.trim(),
    price: Number(fPrice.value),
    categoryId: Number(fCategory.value),
    imageUrl: fImage.value.trim() || null,
    description: fDesc.value.trim() || null,
  };
  mutate(
    "Menyimpan menu...",
    async () => {
      editingId ? await updateMenu(editingId, body) : await createMenu(body);
      resetForm();
    },
    "Menu berhasil disimpan.",
  );
});
cancelButton.addEventListener("click", resetForm);

menuList.addEventListener("click", (event) => {
  const { action, id } = event.target.dataset;
  const item = currentMenu.find((m) => m.id === Number(id));
  if (!item) return;

  if (action === "edit") {
    editingId = item.id;
    fName.value = item.name;
    fPrice.value = item.price;
    fCategory.value = item.categoryId;
    fImage.value = item.imageUrl || "";
    fDesc.value = item.description || "";
    formTitle.textContent = "Edit Menu";
    cancelButton.hidden = false;
    form.scrollIntoView({ behavior: "smooth" });
  }

  if (action === "toggle") {
    mutate(
      "Memperbarui status...",
      () => updateMenu(item.id, { isAvailable: !item.isAvailable }),
      item.isAvailable ? "Menu ditandai habis." : "Menu ditandai tersedia.",
    );
  }

  if (action === "delete" && confirm(`Hapus menu "${item.name}"?`)) {
    mutate(
      "Menghapus menu...",
      () => deleteMenu(item.id),
      "Menu berhasil dihapus.",
    );
  }
});

(async () => {
  try {
    await loadCategories();
  } catch (error) {
    displayMessage("Gagal memuat kategori: " + error.message, true);
    return;
  }
  refreshMenu();
})();
