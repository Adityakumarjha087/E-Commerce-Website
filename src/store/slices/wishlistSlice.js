import { createSlice } from '@reduxjs/toolkit';

const KEY = 'shopkart-wishlist';

const load = () => {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { ids: load() },
  reducers: {
    toggleWishlist: (state, { payload }) => {
      state.ids = state.ids.includes(payload) ? state.ids.filter((id) => id !== payload) : [...state.ids, payload];
    },
  },
});

export const persistWishlist = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state.wishlist.ids));
  } catch {
    // Storage unavailable; the wishlist lasts for this visit only.
  }
};

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
