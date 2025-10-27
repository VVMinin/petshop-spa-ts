import {
  ADD_TO_CART, REMOVE_FROM_CART, UPDATE_QUANTITY, CLEAR_CART,
  type ActionCart
} from '../actions/cart';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const initialState:Product[] = [];

export const cartReducer = (state = initialState, action: ActionCart) => {
  switch (action.type) {
    case ADD_TO_CART:
      { const existingProduct = state.find((item) => item.id === action.payload.id);
      if (existingProduct) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...state, { ...action.payload, quantity: 1 }];
      } }
    case REMOVE_FROM_CART:
      return state.filter((item) => item.id !== action.payload.id);
    case UPDATE_QUANTITY:
      return state.map((item) =>
        item.id === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
    case CLEAR_CART:
      return [];
    default:
      return state;
  }
};
