export function displayIngredients(products) {

    const results = document.getElementById("ingredientResults");
    results.innerHTML = "";

    if (!products || products.length === 0) {
        results.innerHTML = "<p>No results found.</p>";
        return;
    }

    products.slice(0, 10).forEach(product => {

        const card = document.createElement("div");
        card.classList.add("ingredient-card");

        card.innerHTML = `
            <h3>${product.product_name || "Unknown Product"}</h3>
            <p><strong>Ingredients:</strong> ${product.ingredients_text || "Not listed"}</p>
            <button data-name="${product.product_name}">Save</button>
        `;

        results.appendChild(card);
    });
}

export function saveFavorite(product) {
    let favorites = JSON.parse(localStorage.getItem("ingredientFavs")) || [];
    favorites.push(product);
    localStorage.setItem("ingredientFavs", JSON.stringify(favorites));
}

export function renderFavorites() {

    const favoritesDiv = document.getElementById("ingredientFavorites");
    favoritesDiv.innerHTML = "";

    const favorites = JSON.parse(localStorage.getItem("ingredientFavs")) || [];

    favorites.forEach(product => {
        const p = document.createElement("p");
        p.textContent = product.product_name;
        favoritesDiv.appendChild(p);
    });
}
