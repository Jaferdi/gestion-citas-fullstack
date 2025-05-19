import { TimeSlot } from "./TimeSlot";
export interface StaffMember {
  id: number;
  name: string;
  position?: string;
  availableSlots: TimeSlot[];
}
