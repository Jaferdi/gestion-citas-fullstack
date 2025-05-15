import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteAppointmentCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepositoryImpl,
  ) {}

  async execute(id: number): Promise<void> {
    try {
      const appointment =
        await this.appointmentRepository.getAppointmentById(id);
      if (!appointment) {
        throw new HttpException('Appointment not found', HttpStatus.NOT_FOUND);
      }

      await this.appointmentRepository.deleteAppointmentById(id);
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This appointment has been deleted by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Appointment not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
