import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Booking } from '../models/booking';

export interface BookingState {
  bookings: Booking[];
}

const initialBookings: Booking[] = [
  {
    id: 'b-1',
    deskId: 'desk-2',
    deskName: 'Hot Desk A2',
    memberName: 'Alex Rivera',
    memberEmail: 'alex@example.com',
    startTime: '2026-06-15T09:00:00Z',
    endTime: '2026-06-15T17:00:00Z',
    purpose: 'Daily workspace use',
    amount: 120,
  },
  {
    id: 'b-2',
    deskId: 'desk-4',
    deskName: 'Dedicated Desk B1',
    memberName: 'Sarah Jenkins',
    memberEmail: 'sarah.j@example.com',
    startTime: '2026-06-15T10:00:00Z',
    endTime: '2026-06-15T18:00:00Z',
    purpose: 'Dedicated software engineering',
    amount: 200,
  },
  {
    id: 'b-3',
    deskId: 'room-2',
    deskName: 'Focus Room Alpha',
    memberName: 'David Chen',
    memberEmail: 'd.chen@example.com',
    startTime: '2026-06-15T13:00:00Z',
    endTime: '2026-06-15T15:00:00Z',
    purpose: 'Client presentation call',
    amount: 80,
  },
  {
    id: 'b-4',
    deskId: 'room-1',
    deskName: 'Boardroom Echo',
    memberName: 'Quantum Corp',
    memberEmail: 'meetings@quantum.co',
    startTime: '2026-06-16T10:00:00Z',
    endTime: '2026-06-16T12:00:00Z',
    purpose: 'Quarterly board review',
    amount: 120,
  },
];

const initialState: BookingState = {
  bookings: initialBookings,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    addBooking(state, action: PayloadAction<Booking>) {
      state.bookings.push(action.payload);
    },
    updateBooking(state, action: PayloadAction<Partial<Booking> & { id: string }>) {
      const index = state.bookings.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.bookings[index] = { ...state.bookings[index], ...action.payload };
      }
    },
    removeBooking(state, action: PayloadAction<string>) {
      state.bookings = state.bookings.filter(b => b.id !== action.payload);
    },
    reallocateDesk(state, action: PayloadAction<{ bookingId: string; deskId: string; deskName: string }>) {
      const index = state.bookings.findIndex(b => b.id === action.payload.bookingId);
      if (index !== -1) {
        state.bookings[index].deskId = action.payload.deskId;
        state.bookings[index].deskName = action.payload.deskName;
      }
    },
  },
});

export const { addBooking, updateBooking, removeBooking, reallocateDesk } = bookingSlice.actions;
export default bookingSlice.reducer;
