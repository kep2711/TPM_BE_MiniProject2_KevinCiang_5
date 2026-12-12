import { getAllMenu,searchMenu } from "./src/data/state.js";
import { simulateAsync } from "./src/utils/asyncSim.js";
import { displayMenu, displayMessage } from "./src/ui/render.js";

const searchInput = document.getElementById("search-input");

const showAllMenu = () => {
  const allMenu = getAllMenu();
  displayMenu(allMenu);
};

const handleSearch = () => {
  const keyword = searchInput.value;
  const filteredMenu = searchMenu(keyword);
  displayMenu(filteredMenu);
};

searchInput.addEventListener("input", handleSearch);
const initializeApp = async () => {
  try {
    displayMessage("Loading menu...");
    const result = await simulateAsync(1500);
    showAllMenu();
    displayMessage(result);
  } catch (e) {
    displayMessage("Terjadi kesalahan saat memuat menu.");
    console.error(e);
  }
};

initializeApp();
