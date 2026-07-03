import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  result: '',
  selectedVariation: 1
};

export const animationSlice = createSlice({
  name: 'animation',
  initialState,
  reducers: {
    setResult: (state, action) => {
      state.result = action.payload;
    },
    selectVariation: (state, action) => {
      state.selectedVariation = action.payload;
    },
    clearResult: (state) => {
      state.result = '';
      state.selectedVariation = 1;
    },
  },
});

export const { setResult, selectVariation, clearResult } = animationSlice.actions;

// Selectors
export const selectResult = (state) => state.animation.result;
export const selectSelectedVariation = (state) => state.animation.selectedVariation;

export default animationSlice.reducer;
