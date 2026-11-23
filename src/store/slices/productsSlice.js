import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    // Plain instance: the shop's auth header must not go to the product API.
    const { data } = await axios.create().get('https://fakestoreapi.com/products', {
      timeout: 15000,
      headers: { Authorization: null },
    });
    return data;
  },
  { condition: (_, { getState }) => getState().products.status !== 'loading' }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: { products: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default productsSlice.reducer;
