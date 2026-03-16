import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './store/features/counterSlice';
// https://medium.com/@turingvang/nextjs-redux-0eb635d27053

export default configureStore({
  reducer: {
        counter: counterReducer,
  },
})