import { formatPrice } from "../utils/helpers.js";


const menuList = document.getElementById("menu-list")


export const displayMenu = (menu) => {
  menuList.replaceChildren();

  if (menu.length === 0) {
    const emptyMessage = document.createElement("p")
    emptyMessage.textContent = "Menu tidak ditemukan."
    emptyMessage.id = "empty-message"
    menuList.appendChild(emptyMessage)
    return;
  }


  menu.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("menu-card");

    const image = document.createElement("img");
    image.src = item.image_url;
    image.alt = item.name;

    const menuInfo = document.createElement("div");
    menuInfo.classList.add("menu-info");
    const name = document.createElement("h2");
    name.textContent = item.name;
    const description = document.createElement("p")
    description.textContent = item.description;

    const price = document.createElement("span")
    price.classList.add("price")
    price.textContent = formatPrice(item.price)
    menuInfo.append(name, description, price)
    card.append(image, menuInfo)
    menuList.appendChild(card)
  });
};


export const displayMessage = (msg) => {
  const statusMessage = document.getElementById("status-message");
  statusMessage.textContent = msg;
};
