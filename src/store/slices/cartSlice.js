import { createSlice } from '@reduxjs/toolkit';

const KEY = 'shopkart-cart';
export const MAX_QTY = 10;

const load = () => {
  try {
    const items = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(items) ? items.filter((i) => i && i.id && Number.isFinite(i.price) && i.quantity > 0) : [];
  } catch {
    return [];
  }
};

// Totals are always derived from the items so they cannot drift.
const recount = (state) => {
  state.totalQuantity = state.items.reduce((n, i) => n + i.quantity, 0);
  state.totalAmount = state.items.reduce((n, i) => n + i.price * i.quantity, 0);
};

const clamp = (n) => Math.max(1, Math.min(MAX_QTY, n));

const initialState = { items: load(), totalAmount: 0, totalQuantity: 0, isOpen: false };
recount(initialState);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const quantity = payload.quantity || 1;
      const existing = state.items.find((i) => i.id === payload.id);
      if (existing) existing.quantity = clamp(existing.quantity + quantity);
      else {
        const { id, title, price, image, category } = payload;
        state.items.push({ id, title, price, image, category, quantity: clamp(quantity) });
      }
      recount(state);
    },
    updateQuantity: (state, { payload }) => {
      const item = state.items.find((i) => i.id === payload.id);
      if (item) item.quantity = clamp(payload.quantity);
      recount(state);
    },
    removeFromCart: (state, { payload }) => {
      state.items = state.items.filter((i) => i.id !== payload);
      recount(state);
    },
    clearCart: (state) => {
      state.items = [];
      recount(state);
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const persistCart = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state.cart.items));
  } catch {
    // Storage unavailable; the cart lasts for this visit only.
  }
};

export const { addToCart, updateQuantity, removeFromCart, clearCart, openCart, closeCart } = cartSlice.actions;
export default cartSlice.reducer;
