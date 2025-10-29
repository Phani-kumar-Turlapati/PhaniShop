🛍️ PhaniShop – React + Redux E-Commerce App

A simple and elegant E-Commerce web application built using React.js and Redux.
This project demonstrates how to fetch products from an API, display product details, and manage a shopping cart using Redux for state management.

🚀 Features

✅ Fetch and display products from FakeStore API

✅ View detailed product information
✅ Add, remove, and update items in the cart
✅ Calculate total amount dynamically
✅ Checkout simulation (with success message)
✅ Global state management using Redux
✅ Debugging made easy with Redux DevTools
✅ Clean, responsive UI with Semantic UI and custom CSS

🧩 Folder Structure
src/
│
├── containers/
│   ├── Cart.js              → Shopping cart page
│   ├── Checkout.js          → Checkout confirmation
│   ├── Header.js            → Navigation bar with cart count
│   ├── ProductComponent.js  → Displays individual product cards
│   ├── ProductDetail.js     → Shows single product details
│   └── ProductListing.js    → Fetches and lists all products
│
└── redux/
    ├── actions/
    │   ├── cartActions.js        → Actions for cart management
    │   └── productActions.js     → Actions for product state
    │
    ├── constants/
    │   └── action-types.js       → Centralized action type constants
    │
    ├── reducers/
    │   ├── cartReducer.js        → Handles add/remove/update cart logic
    │   ├── productReducer.js     → Handles products & selected product
    │   └── index.js              → Combines all reducers
    │
    └── store.js                  → Creates Redux store & connects DevTools

App.js        → Main app routing setup  
App.css       → Styling  
index.js      → Entry point (wraps app with Redux Provider)

🛠️ Technologies Used

React.js – UI building

Redux – State management

Redux DevTools – Debugging

Axios – API requests

Semantic UI – Prebuilt UI components

FakeStore API – Dummy product data source

⚙️ Setup and Installation

Clone the repository

git clone https://github.com/yourusername/phanishop.git
cd phanishop


Install dependencies

npm install


Start the development server

npm start


View in browser

http://localhost:3000

🧠 How Redux Helps This App

Provides a centralized store for products and cart state

Enables easy communication between components (e.g., Header and Cart)

Prevents prop drilling and keeps code cleaner

Simplifies debugging with Redux DevTools

Makes features like cart quantity updates and clearing cart predictable and consistent
