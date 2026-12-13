import { formatPrice } from "../utils/helpers.js";

const menuList = document.getElementById("menu-list");
const statusMessage = document.getElementById("status-message");
const categoryList = document.getElementById("category-list");
const pagination = document.getElementById("pagination");

const makeButton = (text, action, id, className) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.className = className;
  button.dataset.action = action;
  button.dataset.id = id;
  return button;
};

export const clearMenu = () => menuList.replaceChildren();

export const displayMenu = (menu) => {
  clearMenu();

  if (menu.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "Menu tidak ditemukan.";
    emptyMessage.id = "empty-message";
    menuList.appendChild(emptyMessage);
    return;
  }

  menu.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");
    if (!item.isAvailable) card.classList.add("unavailable");

    const image = document.createElement("img");
    image.src = item.imageUrl || "https://placehold.co/400x300?text=No+Image";
    image.alt = item.name;

    const menuInfo = document.createElement("div");
    menuInfo.classList.add("menu-info");

    const category = document.createElement("span");
    category.classList.add("category-badge");
    category.textContent = item.category.name; // ada karena backend memakai include

    const name = document.createElement("h2");
    name.textContent = item.name;
    if (!item.isAvailable) {
      const sold = document.createElement("span");
      sold.classList.add("sold-badge");
      sold.textContent = "Habis";
      name.append(" ", sold);
    }

    const description = document.createElement("p");
    description.textContent = item.description || "";

    const price = document.createElement("span");
    price.classList.add("price");
    price.textContent = formatPrice(item.price);

    const actions = document.createElement("div");
    actions.classList.add("card-actions");
    actions.append(
      makeButton("Edit", "edit", item.id, "btn btn-light"),
      makeButton(
        item.isAvailable ? "Tandai Habis" : "Tandai Tersedia",
        "toggle",
        item.id,
        "btn btn-light",
      ),
      makeButton("Hapus", "delete", item.id, "btn btn-danger"),
    );

    menuInfo.append(category, name, description, price, actions);
    card.append(image, menuInfo);
    menuList.appendChild(card);
  });
};

export const displayMessage = (msg, isError = false) => {
  statusMessage.textContent = msg;
  statusMessage.classList.toggle("error", isError);
};

// Mengisi <select>, pilihan yang sedang dipilih dipertahankan
export const fillCategorySelect = (select, categories, placeholder) => {
  const previous = select.value;
  select.replaceChildren(new Option(placeholder, ""));
  categories.forEach((c) => select.append(new Option(c.name, c.id)));
  select.value = previous;
};

export const displayCategories = (categories) => {
  categoryList.replaceChildren();

  if (categories.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Belum ada kategori.";
    categoryList.appendChild(empty);
    return;
  }

  categories.forEach((c) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = `${c.name} (${c._count.items} menu)`;

    const actions = document.createElement("div");
    actions.classList.add("card-actions");
    actions.append(
      makeButton("Ubah", "edit-category", c.id, "btn btn-light"),
      makeButton("Hapus", "delete-category", c.id, "btn btn-danger"),
    );

    li.append(label, actions);
    categoryList.appendChild(li);
  });
};

export const displayPagination = (metadata) => {
  pagination.replaceChildren();
  if (!metadata || metadata.totalPages <= 1) return;

  const prev = makeButton("‹ Sebelumnya", "prev", "", "btn btn-light");
  prev.disabled = metadata.page <= 1;

  const info = document.createElement("span");
  info.textContent = `Halaman ${metadata.page} dari ${metadata.totalPages} (${metadata.total} menu)`;

  const next = makeButton("Berikutnya ›", "next", "", "btn btn-light");
  next.disabled = metadata.page >= metadata.totalPages;

  pagination.append(prev, info, next);
};
