import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationEntity } from '../infrastructure/entities/notificationEntity.entity';

@Injectable()
export class NotificationStorageService {
  private readonly pendingNotifications: Map<
    number,
    Array<{ event: string; data: any }>
  > = new Map();

  constructor(
    @InjectRepository(NotificationEntity)
    private notificationRepository: Repository<NotificationEntity>,
  ) {}

  async storeNotification(
    recipientId: number,
    event: string,
    data: any,
  ): Promise<void> {
    await this.notificationRepository.save({
      recipientId,
      event,
      data,
      read: false,
      createdAt: new Date(),
    });
    if (!this.pendingNotifications.has(recipientId)) {
      this.pendingNotifications.set(recipientId, []);
    }

    const notifications = this.pendingNotifications.get(recipientId);
    if (notifications) {
      notifications.push({ event, data });
    }
  }

  getPendingNotifications(
    recipientId: number,
  ): Array<{ event: string; data: any }> {
    return this.pendingNotifications.get(recipientId) || [];
  }

  clearPendingNotifications(recipientId: number): void {
    this.pendingNotifications.set(recipientId, []);
  }

  async getAllUnreadNotifications(
    recipientId: number,
  ): Promise<NotificationEntity[]> {
    return this.notificationRepository.find({
      where: {
        recipientId,
        read: false,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async markAsRead(notificationId: number): Promise<void> {
    await this.notificationRepository.update(
      { id: notificationId },
      { read: true },
    );
  }

  async markAllAsRead(recipientId: number): Promise<void> {
    await this.notificationRepository.update(
      { recipientId, read: false },
      { read: true },
    );
  }
}
