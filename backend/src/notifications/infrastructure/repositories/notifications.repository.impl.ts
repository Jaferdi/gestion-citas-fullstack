import { Injectable } from '@nestjs/common';
import { NotificationRepository } from 'src/notifications/domain/interfaces/notifications.repository';
import { NotificationsGateway } from '../ws/notifications.gateway';
import { AppointmentEntity } from '../../../appointments/infrastructure/entities/appointment.entity';

@Injectable()
export class NotificationRepositoryImpl implements NotificationRepository {
  constructor(private readonly notificationsGateway: NotificationsGateway) {}

  async notifyAppointmentCreated(
    appointment: AppointmentEntity,
  ): Promise<void> {
    if (appointment.staff) {
      const patientName = appointment.user?.firstname || 'Unknown user';
      const procedureTitle =
        appointment.procedure?.title || 'Unspecified procedure';

      const notificationData = {
        id: appointment.id,
        code: appointment.code,
        patientName,
        procedureTitle,
        status: appointment.status,
        title: 'New appointment assigned',
        message: `An appointment with ${patientName} for ${procedureTitle} has been assigned`,
      };

      this.notificationsGateway.sendToStaff(
        appointment.staff.id,
        'appointment:created',
        notificationData,
      );
    }
  }

  async notifyAppointmentStatusChanged(
    appointment: AppointmentEntity,
    previousStatus: string,
  ): Promise<void> {
    if (appointment.staff) {
      this.notificationsGateway.sendToStaff(
        appointment.staff.id,
        'appointment:status-changed',
        {
          id: appointment.id,
          code: appointment.code,
          previousStatus,
          currentStatus: appointment.status,
          date: appointment.date,
        },
      );
    }
  }
  async notifyAppointmentDeclined(
    appointment: AppointmentEntity,
  ): Promise<void> {
    const patientName = appointment.user?.firstname || 'Unknown user';
    const procedureTitle =
      appointment.procedure?.title || 'Unspecified procedure';
      
    if (appointment.staff) {
      this.notificationsGateway.sendToStaff(
        appointment.staff.id,
        'appointment:declined',
        {
          id: appointment.id,
          code: appointment.code,
          date: appointment.date,
          patientName,
          procedureTitle,
          title: 'Appointment declined',
          message: `Appointment with ${patientName} for ${procedureTitle} has been declined`,
        },
      );
    }
    
    if (appointment.user?.id) {
      const staffName = appointment.staff?.name || 'A staff member';
      
      this.notificationsGateway.sendToUser(
        appointment.user.id,
        'appointment:declined',
        {
          id: appointment.id,
          code: appointment.code,
          date: appointment.date,
          staffName,
          procedureTitle,
          title: 'Appointment Declined',
          message: `Your appointment for ${procedureTitle} on ${new Date(appointment.date).toLocaleDateString()} has been declined by ${staffName}.`,
        },
      );
    }
  }
}
