
 // ======================================
 // RETAIL STOREFRONT - CART APPLICATION
 // ======================================

const csvFilePath = "data/working/working-data.csv";

const productContainer = document.getElementById("product-container");
const cartContainer = document.getElementById("cart-container");
const cartSubtotal = document.getElementById("cart-subtotal");

let products = [];
let cart = [];

// Step 1: Convert CSV into rows
function parseCSV(csvText) {
    const rows = [];
    let row = [];
    let value = "";
    let insideQuotes = false;

    for (let i = 0; i < csvText.length; i++) {
        const char = csvText[i];
        const nextChar = csvText[i + 1];

        if (char === '"' && insideQuotes && nextChar === '"') {
            value += '"';
            i++;
        } else if (char === '"') {
            insideQuotes = !insideQuotes;
        } else if (char === "," && !insideQuotes) {
            row.push(value.trim());
            value = "";
        } else if ((char === "\n" || char === "\r") && !insideQuotes) {
            if (char === "\r" && nextChar === "\n") i++;

            row.push(value.trim());

            if (row.some(cell => cell !== "")) {
                rows.push(row);
            }

            row = [];
            value = "";
        } else {
            value += char;
        }
    }

    row.push(value.trim());

    if (row.some(cell => cell !== "")) {
        rows.push(row);
    }

    return rows;
}

// Step 2: Prevent HTML injection
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Step 3: Display products
function displayProducts() {
    productContainer.innerHTML = "";

    if (products.length === 0) {
        productContainer.innerHTML =
            "<p class='status-message'>No products available.</p>";
        return;
    }

    const imageByCategory = {
        Electronics: "images/electronics.jpg",
        Office: "images/office.jpg",
        Accessories: "images/accessories.jpg"
    };

    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.className = "product-image";
        image.src = imageByCategory[product.category] || "images/electronics.jpg";
        image.alt = product.name;

        image.onerror = function () {
            this.alt = "Product image unavailable";
        };

        const info = document.createElement("div");
        info.className = "product-info";

        info.innerHTML = `
            <p class="product-category">${escapeHTML(product.category)}</p>
            <h3>${escapeHTML(product.name)}</h3>
            <p>Product ID: ${escapeHTML(product.product_id)}</p>
            <p class="product-price">₹${product.price.toFixed(2)}</p>
            <p>Stock: ${product.stock}</p>

            <button
                class="add-to-cart-btn"
                data-product-key="${product.product_key}"
                ${product.stock === 0 ? "disabled" : ""}
            >
                ${product.stock === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
        `;

        card.appendChild(image);
        card.appendChild(info);
        productContainer.appendChild(card);
    });
}

// Step 4: Add product to cart
function addToCart(productKey) {
    const product = products.find(
        p => p.product_key === productKey
    );

    if (!product || product.stock <= 0) return;

    const cartItem = cart.find(
        item => item.product_key === productKey
    );

    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity++;
        } else {
            alert("Maximum available stock reached!");
        }
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    renderCart();
}

// Step 5: Change quantity
function changeQuantity(productKey, change) {
    const item = cart.find(
        p => p.product_key === productKey
    );

    if (!item) return;

    const newQuantity = item.quantity + change;

    if (newQuantity < 1) {
        removeFromCart(productKey);
        return;
    }

    if (newQuantity > item.stock) {
        alert("Cannot exceed available stock!");
        return;
    }

    item.quantity = newQuantity;
    renderCart();
}

// Step 6: Remove product
function removeFromCart(productKey) {
    cart = cart.filter(
        item => item.product_key !== productKey
    );

    renderCart();
}

// Step 7: Display cart and calculate subtotal
function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div class="cart-item-info">
                <strong>${escapeHTML(item.name)}</strong>
                <p>₹${item.price.toFixed(2)} × ${item.quantity}</p>
                <p>Item total: ₹${itemTotal.toFixed(2)}</p>
                <p>Available stock: ${item.stock}</p>
            </div>

            <div class="cart-item-actions">
                <button
                    data-action="decrease"
                    data-key="${item.product_key}"
                    ${item.quantity <= 1 ? "disabled" : ""}
                >−</button>

                <span>${item.quantity}</span>

                <button
                    data-action="increase"
                    data-key="${item.product_key}"
                    ${item.quantity >= item.stock ? "disabled" : ""}
                >+</button>

                <button
                    class="remove-btn"
                    data-action="remove"
                    data-key="${item.product_key}"
                >Remove</button>
            </div>
        `;

        cartContainer.appendChild(div);
    });

    cartSubtotal.textContent = subtotal.toFixed(2);
}

// Step 8: Handle button clicks
document.addEventListener("click", function(event) {
    const addButton = event.target.closest(".add-to-cart-btn");

    if (addButton) {
        const productKey = Number(addButton.dataset.productKey);
        addToCart(productKey);
        return;
    }

    const cartButton = event.target.closest("[data-action]");

    if (cartButton) {
        const productKey = Number(cartButton.dataset.key);
        const action = cartButton.dataset.action;

        if (action === "increase") {
            changeQuantity(productKey, 1);
        }

        if (action === "decrease") {
            changeQuantity(productKey, -1);
        }

        if (action === "remove") {
            removeFromCart(productKey);
        }
    }
});

// Step 9: Load and validate CSV
async function loadProducts() {
    try {
        productContainer.innerHTML = "<p>Loading products...</p>";

        const response = await fetch(csvFilePath);

        if (!response.ok) {
            throw new Error("CSV could not be loaded.");
        }

        const csvText = await response.text();
        const rows = parseCSV(csvText);

        if (rows.length < 2) {
            displayProducts();
            renderCart();
            return;
        }

        const headers = rows[0].map(header =>
            header.replace(/^\uFEFF/, "").trim().toLowerCase()
        );

        const requiredFields = [
            "product_id",
            "name",
            "category",
            "price",
            "stock"
        ];

        const missingFields = requiredFields.filter(
            field => !headers.includes(field)
        );

        if (missingFields.length > 0) {
            throw new Error(
                "Missing CSV columns: " + missingFields.join(", ")
            );
        }

        const rawProducts = rows.slice(1).map(row => {
            const product = {};

            headers.forEach((header, index) => {
                product[header] = row[index] ?? "";
            });

            return {
                product_id: product.product_id,
                name: product.name,
                category: product.category,
                price: Number(product.price),
                stock: Number(product.stock)
            };
        });

        // Validate records and assign unique keys
        products = rawProducts
            .filter(product =>
                product.product_id &&
                product.name &&
                product.category &&
                Number.isFinite(product.price) &&
                product.price >= 0 &&
                Number.isInteger(product.stock) &&
                product.stock >= 0
            )
            .map((product, index) => ({
                ...product,
                product_key: index
            }));

        displayProducts();
        renderCart();

        console.log("Total CSV records:", rawProducts.length);
        console.log("Valid products:", products.length);
        console.log("Cart initialized successfully.");

    } catch (error) {
        console.error("Catalog Error:", error);

        productContainer.innerHTML =
            "<p>Unable to load products. Please check the CSV file.</p>";

        cartContainer.innerHTML = "<p>Cart unavailable.</p>";
        cartSubtotal.textContent = "0.00";
    }
}

// Step 10: Start application
loadProducts();
