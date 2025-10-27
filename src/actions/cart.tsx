
export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';

interface Payload {
  id: string;
  productId: string;
  quantity?: number;
}

interface AddToCartAction {
  type: typeof ADD_TO_CART;
  payload: Payload;
}

interface RemoveFromCartAction {
  type: typeof REMOVE_FROM_CART;
  payload: Payload;
}

interface UpdateQuantityCartAction {
  type: typeof UPDATE_QUANTITY;
  payload: Payload;
}

interface ClearCartAction {
  type: typeof CLEAR_CART;
  payload: Payload;
}

export type ActionCart = AddToCartAction | RemoveFromCartAction | UpdateQuantityCartAction | ClearCartAction;

export const addToCart = (product:object) => ({
  type: ADD_TO_CART,
  payload: product,
});

export const removeFromCart = (productId:string) => ({
  type: REMOVE_FROM_CART,
  payload: productId,
});

export const updateQuantity = (productId:string, quantity:number) => ({
  type: UPDATE_QUANTITY,
  payload: { productId, quantity },
});

export const clearCart = () => ({
  type: CLEAR_CART,
});
