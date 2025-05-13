import { Injectable } from '@nestjs/common';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';

@Injectable()
export class GetAvailableStaffUseCase {
  constructor(private readonly appointmentRepository: AppointmentRepositoryImpl) {}

  async execute(date: Date, timeSlot: string, roomId: number): Promise<StaffEntity[]> {
    return this.appointmentRepository.getAvailableStaffForTimeSlot(
      date,
      timeSlot,
      roomId,
    );
  }
}