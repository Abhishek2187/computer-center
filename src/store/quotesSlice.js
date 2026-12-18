import { createSlice } from '@reduxjs/toolkit';
import { quotes } from '../data/quotes';

const quotesSlice = createSlice({
  name: 'quotes',
  initialState: {
    index: Math.floor(Math.random() * quotes.length),
    paused: false,
  },
  reducers: {
    nextQuote(state) {
      state.index = (state.index + 1) % quotes.length;
    },
    prevQuote(state) {
      state.index = (state.index - 1 + quotes.length) % quotes.length;
    },
    togglePause(state) {
      state.paused = !state.paused;
    },
  },
});

export const { nextQuote, prevQuote, togglePause } = quotesSlice.actions;
export default quotesSlice.reducer;
