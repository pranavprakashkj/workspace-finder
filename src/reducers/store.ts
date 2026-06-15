import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import workspaceReducer from './workspaceSlice';
import bookingReducer from './bookingSlice';
import venueReducer from './venueSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    workspace: workspaceReducer,
    booking: bookingReducer,
    venues: venueReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
