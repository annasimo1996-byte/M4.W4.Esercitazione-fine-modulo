# TechStore – E-Commerce CRUD Web App

A dynamic web application simulating a tech product e-commerce store. This project utilizes the Strive School APIs A simple CRUD web application that simulates a tech e-commerce platform. 
Users can browse products, view details, and manage items through a backoffice interface.

## Features

- View all products in a responsive grid layout
- View detailed information for each product
- Add new products via Backoffice
- Handle API requests with async/await
- Display loading states and error feedback

## Tech Stack

- HTML5 / CSS3: Structure and custom styling (gradients, transparencies).
- Bootstrap 5: Framework for responsive layout and components (Navbar, Cards, Modals).
- JavaScript (ES6+): DOM manipulation, event handling, and asynchronous calls (async/await).
- Fetch API: Communication with the Strive School RESTful server.

## Project Structure

.
├── index.html          # Homepage with product list
├── details.html        # Single product detail page
├── backoffice.html     # Page for adding/editing products
├── assets/
│   ├── css/
│   │   └── style.css   # Custom styles (Gradient Navbar, Badges, etc.)
│   └── js/
│       ├── index.js    # Logic for the Home page
│       └── details.js  # Logic for ID retrieval and detail rendering
└── README.md


## API Configuration

To run the project, you must use your personal API Key provided during the course within the fetch calls.

const apiKey = "YOUR_JWT_TOKEN_HERE";
const url = "https://striveschool-api.herokuapp.com/api/product/";

headers: {
  Authorization: `Bearer ${apiKey}`,
  "Content-Type": "application/json"
}


## Code Highlights

### Dynamic ID Management
On the detail page, the unique identifier is retrieved via URLSearchParams, allowing the correct data to load even after a page refresh:

const params = new URLSearchParams(window.location.search);
const id = params.get("id");


### Responsive Card Layout
Cards have been optimized to display the brand in a compact badge and format prices correctly using JavaScript:

// Dynamic rendering example
// Using align-self-start prevents the badge from stretching across the full row
const badge = `<span class="badge bg-info text-white align-self-start mb-2">${product.brand}</span>`;
const price = `<h3>${Number(product.price).toFixed(2)}€</h3>`;


## Getting Started

-  Clone the repository
-  Open the project in VS Code
-  Run with Live Server
-  Insert your API key inside the JavaScript files

## Roadmap

- Implementation of the Delete function in the Backoffice.
- Implementation of the Edit (PUT) function to modify existing products.
- Advanced client-side form validation.

## Author

Developed by [Anna Maria Simonetti] during the Advanced JavaScript course.