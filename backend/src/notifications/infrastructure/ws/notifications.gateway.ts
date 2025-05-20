import {
  WebSocketGateway,
  SubscribeMessage,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { NotificationStorageService } from 'src/notifications/application/notification-storage.service';

interface JwtPayloadCustom extends jwt.JwtPayload {
  id: number;
  staffId?: number;
}

@WebSocketGateway({
  cors: {
    origin: process.env.APP_CORS ?? '*',
    credentials: true,
  },
})
export class NotificationsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  private readonly logger = new Logger(NotificationsGateway.name);

  @WebSocketServer()
  server: Server;
  constructor(
    private readonly notificationStorageService: NotificationStorageService,
  ) {}
  handleConnection(client: Socket) {
    const token =
      client.handshake.query.accessToken || client.handshake.auth?.accessToken;
    console.log('Token:', token);
    const secret = process.env.JWT_SECRET;
    console.log('Secret:', secret);

    if (!secret) {
      this.logger.error('JWT_SECRET is not defined');
      client.disconnect();
      return;
    }

    if (!token) {
      this.logger.warn(`No token provided by client ${client.id}`);
      client.disconnect();
      return;
    }

    try {
      this.logger.log(`Token received: ${token}`);
      const payload = jwt.verify(token, secret) as JwtPayloadCustom;
      this.logger.log(`Decoded payload: ${JSON.stringify(payload)}`);

      const { id, role } = payload;

      if (!id) {
        this.logger.warn(`Invalid payload: id is missing`);
        client.disconnect();
        return;
      }

      if (!role) {
        this.logger.warn(`Invalid payload: role is missing`);
        client.disconnect();
        return;
      }

      this.logger.log(
        `Client ${client.id} connected with id=${id}, role=${role}`,
      );

      if (role === 'staff') {
        client.join(`staff-${id}`);
        client.join('all-staff');
        this.deliverPendingNotifications(id);
      } else if (role === 'ciudadano') {
        client.join(`user-${id}`);
        this.deliverPendingNotifications(id);
      } else {
        client.join(`${role}-${id}`);
      }
    } catch (err: any) {
      this.logger.warn(`Invalid token for client ${client.id}: ${err.message}`);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join-room')
  handleJoinRoom(client: Socket, room: string) {
    client.join(room);
    return { event: 'joined', room };
  }

  private async deliverPendingNotifications(
    recipientId: number,
  ): Promise<void> {
    try {
      const storedNotifications =
        await this.notificationStorageService.getAllUnreadNotifications(
          recipientId,
        );

      if (storedNotifications.length > 0) {
        for (const notification of storedNotifications) {
          this.server
            .to(`staff-${recipientId}`)
            .emit(notification.event, notification.data);
        }
      }
    } catch (error) {
      this.logger.error(
        `Error delivering pending notifications: ${error.message}`,
      );
    }
  }

  sendToStaff(staffId: number, event: string, data: any) {
    const roomName = `staff-${staffId}`;
    const room = this.server.sockets.adapter.rooms.get(roomName);

    this.server.to(roomName).emit(event, data);

    if (!room || room.size === 0) {
      this.notificationStorageService.storeNotification(staffId, event, data);
    }
  }

  sendToUser(userId: number, event: string, data: any) {
    const roomName = `user-${userId}`;
    const room = this.server.sockets.adapter.rooms.get(roomName);

    this.server.to(roomName).emit(event, data);

    if (!room || room.size === 0) {
      this.logger.log(
        `User ${userId} not connected, storing notification for later delivery`,
      );
      this.notificationStorageService.storeNotification(userId, event, data);
    }
  }

  @SubscribeMessage('mark-notification-read')
  handleMarkAsRead(client: Socket, notificationId: number) {
    return this.notificationStorageService.markAsRead(notificationId);
  }

  @SubscribeMessage('mark-all-notifications-read')
  handleMarkAllAsRead(client: Socket, userId: number) {
    return this.notificationStorageService.markAllAsRead(userId);
  }
}
