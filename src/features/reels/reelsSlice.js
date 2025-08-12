// src/features/reels/reelsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const reelsSlice = createSlice({
  name: 'reels',
  initialState: {
    reels: [],
  },
  reducers: {
    addReel: (state, action) => {
      state.reels.unshift(action.payload);
    },
  },
});

export const { addReel } = reelsSlice.actions;
export default reelsSlice.reducer;
