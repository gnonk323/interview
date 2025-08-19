window.addEventListener("DOMContentLoaded", setup);

async function setup() {
	// START HERE
	// API Endpoint: GET /products
	// Returns: Array of product objects with id, title, price (in cents), and array of images

	const ENDPOINT = "/products";

	const productGrid = document.getElementById("product-grid");
	const searchInput = document.getElementById("search-input");
	const sortSelect = document.getElementById("sort-select");

	try {
		const response = await fetch(ENDPOINT);
		if (!response.ok) {
			throw new Error("Failed to fetch products");
		}
		let products = await response.json();

		// sort products ascending by default
		products = sortProductsByPrice(products, "asc");

		renderProducts(products, productGrid);

		// check for search term, filter products to match
		if (searchInput) {
			searchInput.addEventListener("input", (e) => {
				const query = e.target.value.toLowerCase();
        const filtered = products.filter((p) => p.title.toLowerCase().includes(query));
        renderProducts(filtered, productGrid);
			})
		}

		// sort products when select value changes
		if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        const sorted = sortProductsByPrice(products, e.target.value);
        renderProducts(sorted, productGrid);
      });
    }
	} catch (error) {
		console.error("Error fetching products:", error);

		// show error message
    if (productGrid) productGrid.innerHTML = `<p class="error">Failed to load products. Please try again later.</p>`;
	}
}

/**
 * Sorts an array of products by price.
 *
 * @param {Array} products - Array of product objects with a `price` property.
 * @param {string} sortOrder - "asc" for ascending, "desc" for descending.
 * @returns {Array} - New array of products sorted by price.
 */
function sortProductsByPrice(products, sortOrder = "asc") {
  return [...products].sort((a, b) => {
    return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
  });
}

function renderProducts(products, container) {
	// if the container does not exist, handle gracefully
	if (!container) return;

	container.innerHTML = products.map((product) => (
		`<div class="product-card" id="${product.id}">
			<div class="images">
				${product.images.map((image) => `<img src="${image.src}" alt="${product.title}" />`).join("")}
			</div>
			<div class="details">
				<h3>${product.title}</h3>
				<p>$${(product.price / 100).toFixed(2)}</p>
			</div>
		</div>`
	)).join("");
}
