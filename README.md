
# Retail Storefront Catalog with Shopping Cart

## 1. Project Overview

This is a simulated retail storefront practice project developed as part of a frontend development internship assignment.

The application reads product information from a supplied CSV dataset and displays products in a responsive catalog. Users can add products to a shopping cart, increase or decrease quantities, remove products, and view the automatically calculated subtotal.

This is a fictional practice case and does not represent a real client engagement.

## 2. Technologies Used

- HTML5
- CSS3
- JavaScript
- CSV
- Git and GitHub
- Visual Studio Code

## 3. Features

### Product Catalog
- Loads product records from a CSV file.
- Displays product name, category, price, stock and image.
- Uses category-based product images.
- Validates product records before displaying them.
- Responsive layout for desktop, tablet and mobile.

### Shopping Cart
- Add products to the cart.
- Increase and decrease product quantities.
- Prevent quantities from exceeding available stock.
- Disable the increase button at the stock limit.
- Remove products from the cart.
- Automatically calculate item totals.
- Automatically calculate the cart subtotal.
- Display an empty cart message when no products are selected.
- Support separate cart entries for duplicate Product IDs using unique row keys.

## 4. Project Structure

- `index.html` - Main webpage.
- `css/style.css` - Website styling and responsive layout.
- `js/script.js` - CSV processing, product validation and cart functionality.
- `images/` - Product category images.
- `data/original/` - Original supplied practice datasets.
- `data/working/` - Working product dataset.
- `docs/` - Validation documentation.
- `screenshots/validation/` - Testing evidence.

## 5. Input Data

The project uses the supplied `practice-data.csv` as the original practice input.

The working dataset is stored in:

`data/working/working-data.csv`

Required CSV columns:

- product_id
- name
- category
- price
- stock

No real customer information or credentials are used.

## 6. Original-to-Output Workflow

1. Read the supplied CSV dataset.
2. Parse CSV rows using JavaScript.
3. Validate required fields, price and stock.
4. Display valid products in the catalog.
5. Assign a unique internal key to each product row.
6. Allow users to add products to the cart.
7. Apply quantity limits based on available stock.
8. Calculate item totals and cart subtotal.
9. Allow products to be removed from the cart.
10. Validate the application using documented test cases.

## 7. Setup Instructions

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html`.
5. Right-click and select Open with Live Server.
6. The product catalog and cart demo will load in the browser.

## 8. Validation and Testing

Seven test cases were documented:

| Test ID | Test Case | Result |
|---|---|---|
| T01 | Normal product data | PASS |
| T02 | Empty input | PASS |
| T03 | Invalid product data | PASS |
| T04 | Add multiple products | PASS |
| T05 | Quantity stock limit | PASS |
| T06 | Remove product | PASS |
| T07 | Empty cart and zero subtotal | PASS |

Detailed results are available in `docs/validation-results.csv`.

Screenshots are stored in `screenshots/validation/`.

## 9. Assumptions

- Product information is provided through a CSV file.
- Product stock represents the maximum quantity allowed in the cart.
- Each CSV row is treated as a separate product entry, even if Product IDs are repeated.
- Currency is displayed in Indian Rupees (INR).
- The cart subtotal is calculated as price multiplied by quantity for each item.
- The cart is maintained only during the current browser session.

## 10. Limitations

- No backend or database integration.
- No real checkout or payment gateway.
- Cart information is not saved after page refresh.
- Product stock is not modified in the CSV file.
- Product images are assigned by category.
- No user authentication or order management.

## 11. Project Type

Simulated frontend internship practice assignment using fictional retail data.

The project is intended for learning and demonstration purposes only.
