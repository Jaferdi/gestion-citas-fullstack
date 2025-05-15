import { Injectable } from '@nestjs/common';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import { StaffWithAvailability } from '../domain/interfaces/staffWithAvailability.repository';

@Injectable()
export class GetAvailableStaffUseCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepositoryImpl,
  ) {}

  async execute(date: Date, roomId: number): Promise<StaffWithAvailability[]> {
    return this.appointmentRepository.getStaffWithAvailabilityByRoom(
      date,
      roomId,
    );
  }
}
