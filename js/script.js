
// ======================================
// RETAIL STOREFRONT - PRODUCT CATALOG
// ======================================

// CSV file location
const csvFilePath = "data/working/working-data.csv";

// Product container from HTML
const productContainer = document.getElementById("product-container");


// Step 1: Convert CSV text into rows and columns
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
            if (char === "\r" && nextChar === "\n") {
                i++;
            }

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


// Step 2: Display a message
function showMessage(message) {
    productContainer.innerHTML = `<p class="status-message">${message}</p>`;
}


// Step 3: Prevent HTML injection
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, char => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];
    });
}


// Step 4: Create product cards

function displayProducts(products) {
    productContainer.innerHTML = "";

    if (products.length === 0) {
        showMessage("No products available.");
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

        const stockText = product.stock > 0
            ? `In Stock: ${product.stock}`
            : "Out of Stock";

        const productInfo = document.createElement("div");
        productInfo.className = "product-info";

        productInfo.innerHTML = `
            <p class="product-category">${escapeHTML(product.category)}</p>
            <h3>${escapeHTML(product.name)}</h3>
            <p class="product-id">Product ID: ${escapeHTML(product.product_id)}</p>
            <p class="product-price">₹${product.price.toFixed(2)}</p>
            <p class="product-stock">${stockText}</p>
        `;

        card.appendChild(image);
        card.appendChild(productInfo);

        productContainer.appendChild(card);
    });
}


// Step 5: Read and validate CSV data
async function loadProducts() {
    try {
        showMessage("Loading products...");

        const response = await fetch(csvFilePath);

        if (!response.ok) {
            throw new Error("CSV file could not be loaded.");
        }

        const csvText = await response.text();
        const rows = parseCSV(csvText);

        if (rows.length < 2) {
            showMessage("No product records found.");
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

        const products = rows.slice(1).map(row => {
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

        // Keep only valid product records
        const validProducts = products.filter(product =>
            product.product_id &&
            product.name &&
            product.category &&
            product.price >= 0 &&
            Number.isFinite(product.price) &&
            Number.isInteger(product.stock) &&
            product.stock >= 0
        );

        displayProducts(validProducts);

        console.log("Total CSV records:", products.length);
        console.log("Valid products displayed:", validProducts.length);

    } catch (error) {
        console.error("Catalog Error:", error);
        showMessage("Unable to load products. Please check the CSV file.");
    }
}


// Step 6: Start application
loadProducts();
