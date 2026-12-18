import { createSlice } from '@reduxjs/toolkit';
import { photos } from '../data/photos';

const gallerySlice = createSlice({
  name: 'gallery',
  initialState: {
    // Index of the photo open in the lightbox, or null when closed.
    activeIndex: null,
  },
  reducers: {
    openPhoto(state, action) {
      state.activeIndex = action.payload;
    },
    closePhoto(state) {
      state.activeIndex = null;
    },
    // payload: +1 for next, -1 for previous (wraps around)
    stepPhoto(state, action) {
      if (state.activeIndex === null) return;
      const total = photos.length;
      state.activeIndex = (state.activeIndex + action.payload + total) % total;
    },
  },
});

export const { openPhoto, closePhoto, stepPhoto } = gallerySlice.actions;
export default gallerySlice.reducer;
