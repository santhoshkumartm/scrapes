import { configureStore } from '@reduxjs/toolkit';
import animationReducer from './slices/animationSlice';

export const store = configureStore({
  reducer: {
    animation: animationReducer,
  },
});

export default store;
