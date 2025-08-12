// src/features/storySlice.js
import { createSlice } from '@reduxjs/toolkit';

const storySlice = createSlice({
  name: 'stories',
  initialState: {
    items: [],
  },
  reducers: {
    addStory: (state, action) => {
      state.items.unshift(action.payload); // latest story first
    },
  },
});

export const { addStory } = storySlice.actions;
export default storySlice.reducer;
