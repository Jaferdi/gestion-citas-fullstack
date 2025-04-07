import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';

@Injectable()
export class DeleteAppointmentCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepositoryImpl,
  ) {}

  async execute(appointmentId: number): Promise<string> {
    const appointment =
      await this.appointmentRepository.getAppointmentById(appointmentId);

    if (!appointment) {
      throw new HttpException('appointment not found', HttpStatus.NOT_FOUND);
    }
    await this.appointmentRepository.deleteAppointmentById(appointmentId);
    return 'Appointment deleted successfully';
  }
}
