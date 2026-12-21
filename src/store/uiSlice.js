import { createSlice } from '@reduxjs/toolkit';

function getInitialTheme() {
  try {
    return localStorage.getItem('cc-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    menuOpen: false, // mobile navigation
    activeCourseId: 'class-11-12', // interactive course syllabus selector
    topperFilter: 'all', // 'all' | '95' | '90'
    openFaqId: 'courses', // interactive FAQ accordion
    theme: getInitialTheme(), // 'dark' | 'light'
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
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('cc-theme', state.theme);
      } catch {
        // Ignore storage errors in restricted environments.
      }
    },
  },
});

export const {
  toggleMenu,
  closeMenu,
  setActiveCourse,
  setTopperFilter,
  toggleFaq,
  toggleTheme,
} = uiSlice.actions;
export default uiSlice.reducer;
