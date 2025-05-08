export interface Appointment {
    id?: number;
    description: string;
    date: Date;
    status: 'pending' | 'in_progress' | 'completed' | 'declined';
    code?: string;
    isCita: boolean;
    user: number;
    staff?: number;
    procedure: number;
    department: number;
    subdepartment: number;
    room: number;
  }