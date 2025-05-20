import { Module } from '@nestjs/common';
import { NotificationsGateway } from './infrastructure/ws/notifications.gateway';
import { NotificationsService } from './application/notifications.service';

@Module({
  providers: [NotificationsGateway, NotificationsService],
  exports: [NotificationsService],
})
export class NotificationsModule {}
