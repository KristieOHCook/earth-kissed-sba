export async function fetchIngredientInfo(query) {

    const url = `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Network response failed");
        }

        const data = await response.json();
        return data.products;

    } catch (error) {
        console.error("API Error:", error);
        return null;
    }
}
