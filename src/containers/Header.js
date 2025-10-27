// src/containers/Header.js
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const cartItems = useSelector((state) => state.cart?.cartItems || []);
  return (
    <div className="ui menu">
      <div className="ui container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0" }}>
        <Link to="/" className="item" style={{ fontSize: "1.4rem", fontWeight: "700", textDecoration: "none", color: "#000" }}>
          🛒 PhaniShop
        </Link>
        <div>
          <Link to="/cart" className="ui blue button">
            Cart ({cartItems.length})
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;


