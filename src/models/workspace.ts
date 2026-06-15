export type DeskType = 'hot-desk' | 'dedicated-desk' | 'meeting-room';
export type DeskStatus = 'available' | 'occupied' | 'maintenance';

export interface Desk {
  id: string;
  name: string;
  type: DeskType;
  status: DeskStatus;
  pricePerHour: number;
  currentMemberId?: string;
}

export interface CanvasObject {
  id: string;
  type: string;
  left: number;
  top: number;
  width: number;
  height: number;
  scaleX: number;
  scaleY: number;
  angle: number;
  fill: string;
  name: string;
}

export interface WorkspaceLayout {
  id: string;
  name: string;
  objects: CanvasObject[];
  width: number;
  height: number;
}
