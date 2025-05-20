// notifications/infrastructure/notification.repository.impl.ts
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
      this.notificationsGateway.sendToStaff(
        appointment.staff.id,
        'appointment:created',
        {
          id: appointment.id,
          code: appointment.code,
          date: appointment.date,
          patientName: appointment.user.firstname,
          procedureTitle: appointment.procedure.title,
          status: appointment.status,
        },
      );
    }

    this.notificationsGateway.sendToAllStaff('appointment:created:global', {
      id: appointment.id,
      department: appointment.department.name,
      date: appointment.date,
    });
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

    this.notificationsGateway.sendToUser(
      appointment.user.id,
      'appointment:status-changed',
      {
        id: appointment.id,
        code: appointment.code,
        status: appointment.status,
        date: appointment.date,
      },
    );
  }

  async notifyAppointmentDeclined(
    appointment: AppointmentEntity,
  ): Promise<void> {
    if (appointment.staff) {
      this.notificationsGateway.sendToStaff(
        appointment.staff.id,
        'appointment:declined',
        {
          id: appointment.id,
          code: appointment.code,
          date: appointment.date,
          reason: 'Declined by user',
        },
      );
    }
  }
}
