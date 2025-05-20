import { Module } from '@nestjs/common';
import { NotificationsGateway } from './infrastructure/ws/notifications.gateway';
import { NotificationsService } from './application/notifications.service';
import { NotificationRepositoryImpl } from './infrastructure/repositories/notifications.repository.impl';

@Module({
  providers: [
    NotificationsGateway,
    NotificationsService,
    NotificationRepositoryImpl,
  ],
  exports: [NotificationsService],
})
export class NotificationsModule {}
