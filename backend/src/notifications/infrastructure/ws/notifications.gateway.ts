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
    const secret = process.env.JWT_SECRET;

    if (!secret || !token) {
      client.disconnect();
      return;
    }

    try {
      const payload = jwt.verify(token, secret) as JwtPayloadCustom;
      const { id, role } = payload;

      if (!id || !role) {
        client.disconnect();
        return;
      }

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
    } catch (err) {
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    // No log needed
  }

  @SubscribeMessage('join-room')
  handleJoinRoom(client: Socket, room: string) {
    client.join(room);
    return { event: 'joined', room };
  }

  @SubscribeMessage('get-pending-notifications')
  async handleGetPendingNotifications(client: Socket): Promise<void> {
    try {
      const token =
        client.handshake.auth?.accessToken ||
        client.handshake.query.accessToken;
      const secret = process.env.JWT_SECRET;

      if (!secret || !token) {
        return;
      }

      try {
        const payload = jwt.verify(token as string, secret) as JwtPayloadCustom;
        const userId = payload.id;

        if (!userId) {
          return;
        }

        await this.deliverPendingNotifications(userId);
      } catch (jwtError) {
        client.emit('error', { message: 'Authentication failed' });
      }
    } catch (error) {
      client.emit('error', { message: 'Failed to get notifications' });
    }
  }

  private async deliverPendingNotifications(
    recipientId: number,
  ): Promise<void> {
    try {
      const storedNotifications =
        await this.notificationStorageService.getAllUnreadNotifications(
          recipientId,
        );

      this.server
        .to(`staff-${recipientId}`)
        .emit('pending-notifications', storedNotifications);

      if (storedNotifications.length > 0) {
        for (const notification of storedNotifications) {
          this.server
            .to(`staff-${recipientId}`)
            .emit(notification.event, notification.data);
        }
      }
    } catch (error) {
      // Cannot send error directly to client
    }
  }

  async sendToStaff(staffId: number, event: string, data: any) {
    try {
      const roomName = `staff-${staffId}`;
      const room = this.server.sockets.adapter.rooms.get(roomName);

      this.server.to(roomName).emit(event, data);

      // Always store notification regardless of connection status for reliability
      await this.notificationStorageService.storeNotification(
        staffId,
        event,
        data,
      );
    } catch (error) {
      // Error handled silently
    }
  }

  @SubscribeMessage('mark-notification-read')
  async handleMarkAsRead(client: Socket, notificationId: number) {
    try {
      await this.notificationStorageService.markAsRead(notificationId);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  @SubscribeMessage('mark-all-notifications-read')
  async handleMarkAllAsRead(client: Socket) {
    try {
      const token =
        client.handshake.auth?.accessToken ||
        client.handshake.query.accessToken;
      const secret = process.env.JWT_SECRET;

      if (!secret || !token) {
        return { success: false, error: 'Authentication required' };
      }

      const payload = jwt.verify(token as string, secret) as JwtPayloadCustom;
      const userId = payload.id;

      if (!userId) {
        return { success: false, error: 'Invalid authentication' };
      }

      await this.notificationStorageService.markAllAsRead(userId);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}
