import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UIState {
  sidebarOpen: boolean;
  themeMode: 'light' | 'dark';
  activeView: 'dashboard' | 'saved' | 'community' | 'bookings' | 'venue' | 'profile';
}

const initialState: UIState = {
  sidebarOpen: true,
  themeMode: 'light',
  activeView: 'dashboard',

};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.sidebarOpen = action.payload;
    },
    toggleTheme(state) {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
    setThemeMode(state, action: PayloadAction<'light' | 'dark'>) {
      state.themeMode = action.payload;
    },
    setActiveView(state, action: PayloadAction<'dashboard' | 'saved' | 'community' | 'bookings' | 'venue'>) {
      state.activeView = action.payload;
    },
  },
});

export const { toggleSidebar, setSidebarOpen, toggleTheme, setThemeMode, setActiveView } = uiSlice.actions;
export default uiSlice.reducer;
