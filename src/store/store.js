import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { persistCart } from './slices/cartSlice';
import productsReducer from './slices/productsSlice';
import wishlistReducer, { persistWishlist } from './slices/wishlistSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    wishlist: wishlistReducer,
  },
});

let previous = store.getState();
store.subscribe(() => {
  const state = store.getState();
  if (state.cart.items !== previous.cart.items) persistCart(state);
  if (state.wishlist.ids !== previous.wishlist.ids) persistWishlist(state);
  previous = state;
});
