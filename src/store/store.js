import { configureStore } from '@reduxjs/toolkit';
import quotesReducer from './quotesSlice';
import galleryReducer from './gallerySlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    quotes: quotesReducer,
    gallery: galleryReducer,
    ui: uiReducer,
  },
});
