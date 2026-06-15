export interface Booking {
  id: string;
  deskId: string;
  deskName: string;
  memberName: string;
  memberEmail: string;
  startTime: string; // ISO format
  endTime: string; // ISO format
  purpose: string;
  amount: number;
}
