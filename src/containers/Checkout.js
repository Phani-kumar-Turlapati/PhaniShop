import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();

  const totalAmount = cartItems
    .reduce((total, item) => total + item.price * item.qty, 0)
    .toFixed(2);

  const handlePayment = () => {
    alert("✅ Payment Successful! Thank you for shopping with PhaniShop.");
    navigate("/");
  };

  return (
    <div className="ui container" style={{ marginTop: "80px" }}>
      <h2>Checkout</h2>
      {cartItems.length === 0 ? (
        <h3>No items in your cart.</h3>
      ) : (
        <>
          <div className="ui segments">
            {cartItems.map((item) => (
              <div key={item.id} className="ui segment">
                <h4>{item.title}</h4>
                <p>
                  {item.qty} × ${item.price} = ${(item.qty * item.price).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <h3>Total Amount: ${totalAmount}</h3>
          <button className="ui primary huge button" onClick={handlePayment}>
            Pay Now 💰
          </button>
        </>
      )}
    </div>
  );
};

export default Checkout;
