
# Retail Storefront Catalog

## Project Overview
A responsive retail storefront catalog developed as a frontend development internship practice project.

The website reads product records from a CSV file and displays them as product cards in a responsive grid layout.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- CSV
- Git and GitHub

## Features
- Dynamic product cards generated using JavaScript.
- CSV data loading using Fetch API.
- Category-based product images.
- Product name, category, price and stock display.
- Responsive layout for desktop, tablet and mobile.
- Validation for missing fields, invalid prices and negative stock.
- Friendly messages for empty input.

## Project Structure
- index.html - Main webpage.
- css/style.css - Website styling and responsive layout.
- js/script.js - CSV parsing, validation and product rendering.
- images/ - Product images.
- data/original/ - Original supplied datasets and template.
- data/working/ - Working dataset.
- docs/ - Project documentation and validation results.
- screenshots/validation/ - Testing evidence.

## Setup Instructions
1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.
6. The product catalog will load from data/working/working-data.csv.

## Validation
Three test cases were performed:
- T01: Normal input.
- T02: Missing or empty input.
- T03: Constraint violation.

Detailed results are available in docs/validation-results.csv.

## Assumptions
- Product records are supplied through a CSV file.
- Product images are mapped using product categories.
- Product images are local project assets.
- Currency is displayed in Indian Rupees (₹).
- Invalid product records are excluded from display.

## Limitations
- Product data is loaded from a local CSV file.
- No backend or database integration is included.
- Product images are assigned by category rather than individual product.
- No shopping cart or payment functionality is included.

## Project Type
Simulated internship practice project using synthetic retail catalog data.
