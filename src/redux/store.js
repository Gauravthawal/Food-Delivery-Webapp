 // src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import cartSlice from './cartSlice'; // path relative to this file

const store = configureStore({
  reducer: {
    cart: cartSlice,
  },
});

export default store;
