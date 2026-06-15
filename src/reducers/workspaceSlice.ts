import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Desk, CanvasObject } from '../models/workspace';

export interface WorkspaceState {
  desks: Desk[];
  canvasObjects: CanvasObject[];
}

const initialDesks: Desk[] = [
  { id: 'desk-1', name: 'Hot Desk A1', type: 'hot-desk', status: 'available', pricePerHour: 15 },
  { id: 'desk-2', name: 'Hot Desk A2', type: 'hot-desk', status: 'occupied', pricePerHour: 15, currentMemberId: 'm-1' },
  { id: 'desk-3', name: 'Hot Desk A3', type: 'hot-desk', status: 'available', pricePerHour: 15 },
  { id: 'desk-4', name: 'Dedicated Desk B1', type: 'dedicated-desk', status: 'occupied', pricePerHour: 25, currentMemberId: 'm-2' },
  { id: 'desk-5', name: 'Dedicated Desk B2', type: 'dedicated-desk', status: 'maintenance', pricePerHour: 25 },
  { id: 'desk-6', name: 'Dedicated Desk B3', type: 'dedicated-desk', status: 'available', pricePerHour: 25 },
  { id: 'room-1', name: 'Boardroom Echo', type: 'meeting-room', status: 'available', pricePerHour: 60 },
  { id: 'room-2', name: 'Focus Room Alpha', type: 'meeting-room', status: 'occupied', pricePerHour: 40, currentMemberId: 'm-3' },
];

const initialCanvasObjects: CanvasObject[] = [
  { id: 'room-1-rect', type: 'rect', left: 60, top: 40, width: 180, height: 120, scaleX: 1, scaleY: 1, angle: 0, fill: 'rgba(234, 88, 12, 0.15)', name: 'Boardroom Echo' },
  { id: 'room-2-rect', type: 'rect', left: 450, top: 40, width: 150, height: 100, scaleX: 1, scaleY: 1, angle: 0, fill: 'rgba(59, 130, 246, 0.15)', name: 'Focus Room Alpha' },
  { id: 'desk-1-circ', type: 'circle', left: 100, top: 220, width: 60, height: 60, scaleX: 1, scaleY: 1, angle: 0, fill: 'rgba(16, 185, 129, 0.2)', name: 'Hot Desk A1' },
  { id: 'desk-2-circ', type: 'circle', left: 220, top: 220, width: 60, height: 60, scaleX: 1, scaleY: 1, angle: 0, fill: 'rgba(239, 68, 68, 0.2)', name: 'Hot Desk A2' },
  { id: 'desk-3-circ', type: 'circle', left: 340, top: 220, width: 60, height: 60, scaleX: 1, scaleY: 1, angle: 0, fill: 'rgba(16, 185, 129, 0.2)', name: 'Hot Desk A3' },
];

const initialState: WorkspaceState = {
  desks: initialDesks,
  canvasObjects: initialCanvasObjects,
};

const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    addDesk(state, action: PayloadAction<Desk>) {
      state.desks.push(action.payload);
    },
    updateDesk(state, action: PayloadAction<Partial<Desk> & { id: string }>) {
      const index = state.desks.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.desks[index] = { ...state.desks[index], ...action.payload };
      }
    },
    removeDesk(state, action: PayloadAction<string>) {
      state.desks = state.desks.filter(d => d.id !== action.payload);
    },
    setCanvasObjects(state, action: PayloadAction<CanvasObject[]>) {
      state.canvasObjects = action.payload;
    },
    clearCanvas(state) {
      state.canvasObjects = [];
    },
  },
});

export const { addDesk, updateDesk, removeDesk, setCanvasObjects, clearCanvas } = workspaceSlice.actions;
export default workspaceSlice.reducer;
