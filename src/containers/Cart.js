import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateCartQty, clearCart } from "../redux/actions/cartActions";
import "../App.css";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems || []);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, e) => {
    const quantity = parseInt(e.target.value);
    if (quantity > 0) {
      dispatch(updateCartQty(id, quantity));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert("✅ Payment Successful! Thank you for shopping with PhaniShop!");
    dispatch(clearCart());
  };

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="ui grid container" style={{ marginTop: "6rem", marginBottom: "3rem" }}>
      <h2 style={{ textAlign: "center", width: "100%", marginBottom: "20px" }}>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <h3 style={{ textAlign: "center", width: "100%" }}>Your cart is empty!</h3>
      ) : (
        <div className="ui divided items" style={{ width: "100%" }}>
          {cartItems.map((item) => (
            <div className="item" key={item.id} style={{ padding: "15px" }}>
              <div className="image">
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ height: "100px", width: "100px", objectFit: "contain" }}
                />
              </div>
              <div className="content">
                <div className="header">{item.title}</div>
                <div className="meta">₹{item.price}</div>

                <div className="extra">
                  <label style={{ marginRight: "8px" }}>Qty:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, e)}
                    style={{ width: "60px", marginRight: "12px" }}
                  />
                  <button className="ui red button" onClick={() => handleRemove(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          <div
            style={{
              textAlign: "right",
              fontWeight: "bold",
              fontSize: "1.2rem",
              padding: "20px",
            }}
          >
            Total Amount: ₹{totalAmount.toFixed(2)}
          </div>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button className="ui green button big" onClick={handleCheckout}>
              Proceed to Checkout 💳
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;






