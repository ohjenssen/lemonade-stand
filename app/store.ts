import { configureStore } from '@reduxjs/toolkit';
import lemonReducer from './store/features/lemonSlice';
import cartReducer from './store/features/cartSlice';
// https://medium.com/@turingvang/nextjs-redux-0eb635d27053

export default configureStore({
  reducer: {
        lemon: lemonReducer,
        cart: cartReducer
  },
})