import { AppointmentEntity } from '../../../appointments/infrastructure/entities/appointment.entity';

export abstract class NotificationRepository {
  abstract notifyAppointmentCreated(
    appointment: AppointmentEntity,
  ): Promise<void>;
  abstract notifyAppointmentStatusChanged(
    appointment: AppointmentEntity,
    previousStatus: string,
  ): Promise<void>;
  abstract notifyAppointmentCanceled(
    appointment: AppointmentEntity,
  ): Promise<void>;
}
