// src/App.js (with header)
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./containers/Header";
import ProductListing from "./containers/ProductListing";
import ProductDetail from "./containers/ProductDetail";
import Cart from "./containers/Cart";
import Checkout from "./containers/Checkout";

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <div className="main-content">
          <Routes>
  <Route path="/" element={<ProductListing />} />
  <Route path="/product/:productId" element={<ProductDetail />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="*" element={<h2>404 Not Found!</h2>} />
</Routes>

        </div>
      </Router>
    </div>
  );
}

export default App;




