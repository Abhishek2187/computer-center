import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    menuOpen: false, // mobile navigation
    activeCourseId: 'class-11-12', // interactive course syllabus selector
    topperFilter: 'all', // 'all' | '95' | '90'
    openFaqId: 'courses', // interactive FAQ accordion
  },
  reducers: {
    toggleMenu(state) {
      state.menuOpen = !state.menuOpen;
    },
    closeMenu(state) {
      state.menuOpen = false;
    },
    setActiveCourse(state, action) {
      state.activeCourseId = action.payload;
    },
    setTopperFilter(state, action) {
      state.topperFilter = action.payload;
    },
    toggleFaq(state, action) {
      state.openFaqId = state.openFaqId === action.payload ? null : action.payload;
    },
  },
});

export const {
  toggleMenu,
  closeMenu,
  setActiveCourse,
  setTopperFilter,
  toggleFaq,
} = uiSlice.actions;
export default uiSlice.reducer;
