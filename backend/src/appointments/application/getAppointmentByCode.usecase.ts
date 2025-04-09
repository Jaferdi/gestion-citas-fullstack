import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import { AppointmentEntity } from '../infrastructure/entities/appointment.entity';

@Injectable()
export class GetAppointmentByCodeUseCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepositoryImpl,
  ) {}

  async execute(code: string): Promise<AppointmentEntity> {
    const appointment =
      await this.appointmentRepository.getAppointmentByCode(code);

    if (!appointment) {
      throw new HttpException('Appointment not found', HttpStatus.NOT_FOUND);
    }

    const appointmentWithRelations =
      await this.appointmentRepository.getAppointmentByIdWithAllRelations(
        appointment.id,
      );
    if (!appointmentWithRelations) {
      throw new HttpException('Appointment not found', HttpStatus.NOT_FOUND);
    }

    return appointmentWithRelations;
  }
}
