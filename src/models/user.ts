export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'member';
  status: 'active' | 'inactive';
  joinedDate: string;
}
