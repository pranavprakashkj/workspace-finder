import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { MOCK_VENUES, Venue } from '../constants/venues';

export interface VenueState {
  venues: Venue[];
}

const initialState: VenueState = {
  venues: MOCK_VENUES,
};

const venueSlice = createSlice({
  name: 'venues',
  initialState,
  reducers: {
    addVenue(state, action: PayloadAction<Venue>) {
      state.venues.push(action.payload);
    },
    toggleSaveVenue(state, action: PayloadAction<string>) {
      const venue = state.venues.find(v => v.id === action.payload);
      if (venue) {
        venue.saved = !venue.saved;
      }
    },
    updateOccupancy(state, action: PayloadAction<{ id: string; status: Venue['occupancyStatus']; color: Venue['occupancyColor'] }>) {
      const venue = state.venues.find(v => v.id === action.payload.id);
      if (venue) {
        venue.occupancyStatus = action.payload.status;
        venue.occupancyColor = action.payload.color;
      }
    }
  }
});

export const { addVenue, toggleSaveVenue, updateOccupancy } = venueSlice.actions;
export default venueSlice.reducer;
