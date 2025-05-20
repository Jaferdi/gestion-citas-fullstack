import { Injectable } from '@nestjs/common';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { NotificationRepositoryImpl } from '../infrastructure/repositories/notifications.repository.impl';

@Injectable()
export class NotificationsService {
  constructor(private readonly notificationRepo: NotificationRepositoryImpl) {}

  notifyAppointmentCreated(appointment: AppointmentEntity) {
    return this.notificationRepo.notifyAppointmentCreated(appointment);
  }

  notifyAppointmentStatusChanged(
    appointment: AppointmentEntity,
    previousStatus: string,
  ) {
    return this.notificationRepo.notifyAppointmentStatusChanged(
      appointment,
      previousStatus,
    );
  }

  notifyAppointmentCanceled(appointment: AppointmentEntity) {
    return this.notificationRepo.notifyAppointmentCanceled(appointment);
  }
}
