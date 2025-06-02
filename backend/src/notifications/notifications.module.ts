import { Module } from '@nestjs/common';
import { NotificationsGateway } from './infrastructure/ws/notifications.gateway';
import { NotificationsService } from './application/notifications.service';
import { NotificationRepositoryImpl } from './infrastructure/repositories/notifications.repository.impl';
import { NotificationStorageService } from './application/notification-storage.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationEntity } from './infrastructure/entities/notificationEntity.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NotificationEntity])],
  providers: [
    NotificationsGateway,
    NotificationsService,
    NotificationRepositoryImpl,
    NotificationStorageService,
  ],
  exports: [NotificationsService],
})
export class NotificationsModule {}
