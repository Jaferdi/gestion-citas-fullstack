export interface StaffWithAvailability {
  availableSlots: { time: string; available: boolean }[];
}
