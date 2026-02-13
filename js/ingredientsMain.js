import { fetchIngredientInfo } from "./api.js";
import { displayIngredients, saveFavorite, renderFavorites } from "./ui.js";

const searchBtn = document.getElementById("ingredientBtn");
const searchInput = document.getElementById("ingredientSearch");

searchBtn.addEventListener("click", async () => {

    const query = searchInput.value.trim();

    if (!query) return;

    const products = await fetchIngredientInfo(query);

    displayIngredients(products);
    attachSaveEvents(products);
});

function attachSaveEvents(products) {

    const buttons = document.querySelectorAll("button[data-name]");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            const name = button.getAttribute("data-name");

            const selected = products.find(p => p.product_name === name);

            if (selected) {
                saveFavorite(selected);
                renderFavorites();
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderFavorites();
});
