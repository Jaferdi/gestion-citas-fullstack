export interface Staff {
  id: string;
  name: string;
  position: string;
  email: string;
  password: string;
  phoneNumber: string;
  photo: string;
  startTime: string;
  endTime: string;
  workDays: string[];
  department?: number;
  subdepartment?: number;
  rooms?: number[];
}
