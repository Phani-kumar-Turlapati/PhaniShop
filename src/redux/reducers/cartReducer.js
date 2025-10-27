const initialState = {
  cartItems: [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      const item = action.payload;
      const exist = state.cartItems.find((x) => x.id === item.id);

      if (exist) {
        // if already exists, just increase quantity by 1
        return {
          ...state,
          cartItems: state.cartItems.map((x) =>
            x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
          ),
        };
      } else {
        // new item
        return {
          ...state,
          cartItems: [...state.cartItems, { ...item, quantity: 1 }],
        };
      }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cartItems: state.cartItems.filter((x) => x.id !== action.payload),
      };

    case "UPDATE_CART_QTY":
      return {
        ...state,
        cartItems: state.cartItems.map((x) =>
          x.id === action.payload.id ? { ...x, quantity: action.payload.quantity } : x
        ),
      };

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
};




