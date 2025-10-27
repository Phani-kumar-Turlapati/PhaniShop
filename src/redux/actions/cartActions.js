export const addToCart = (product) => {
  return {
    type: "ADD_TO_CART",
    payload: product,
  };
};

export const removeFromCart = (id) => {
  return {
    type: "REMOVE_FROM_CART",
    payload: id,
  };
};

export const updateCartQty = (id, quantity) => {
  return {
    type: "UPDATE_CART_QTY",
    payload: { id, quantity },
  };
};

export const clearCart = () => {
  return {
    type: "CLEAR_CART",
  };
};






