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
  role?: string;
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
  @WebSocketServer() server: Server;

  constructor(
    private readonly notificationStorageService: NotificationStorageService,
  ) {}

  handleConnection(client: Socket) {
    const payload = this.authenticate(client);
    if (!payload) client.disconnect();
  }

  handleDisconnect() {}

  private authenticate(client: Socket): JwtPayloadCustom | null {
    const token =
      client.handshake.query.accessToken || client.handshake.auth?.accessToken;
    if (!token) return null;

    const payload = this.verifyToken(token as string);
    if (!payload) return null;

    this.setupClientRooms(client, payload);
    return payload;
  }
  private verifyToken(token: string | string[]): JwtPayloadCustom | null {
    const secret = process.env.JWT_SECRET;
    if (!secret || !token) return null;

    try {
      const payload = jwt.verify(token as string, secret, {
        ignoreExpiration: false 
      }) as JwtPayloadCustom;
      return payload?.id && payload?.role ? payload : null;
    } catch (error) {
      console.error('Error al verificar token websocket:', error);
      return null;
    }
  }

  private setupClientRooms(
    client: Socket,
    { id, role }: JwtPayloadCustom,
  ): void {
    if (role === 'staff') {
      client.join(`staff-${id}`);
      client.join('all-staff');
      this.deliverPendingNotifications(id);
    } else if (role === 'ciudadano') {
      client.join(`user-${id}`);
      this.deliverPendingNotifications(id);
    } else if (role) {
      client.join(`${role}-${id}`);
    }
  }

  @SubscribeMessage('get-pending-notifications')
  async handleGetPendingNotifications(client: Socket): Promise<void> {
    const payload = this.authenticate(client);

    if (!payload) {
      client.emit('error', { message: 'Authentication failed' });
      return;
    }

    try {
      await this.deliverPendingNotifications(payload.id);
    } catch {
      client.emit('error', { message: 'Failed to get notifications' });
    }
  }
  private async deliverPendingNotifications(
    recipientId: number,
  ): Promise<void> {
    try {
      const notifications =
        await this.notificationStorageService.getAllUnreadNotifications(
          recipientId,
        );

      // Send to both potential roles since we don't know what role the recipient has here
      this.server
        .to(`staff-${recipientId}`)
        .emit('pending-notifications', notifications);
        
      this.server
        .to(`user-${recipientId}`)
        .emit('pending-notifications', notifications);
    } catch (error) {
      this.logger.error(`Notification delivery failed: ${error.message}`);
    }
  }

  async sendToStaff(staffId: number, event: string, data: any) {
    try {
      this.server.to(`staff-${staffId}`).emit(event, data);
      await this.notificationStorageService.storeNotification(
        staffId,
        event,
        data,
      );
    } catch (error) {
      this.logger.error(`Notification send failed: ${error.message}`);
    }
  }
  
  async sendToUser(userId: number, event: string, data: any) {
    try {
      this.server.to(`user-${userId}`).emit(event, data);
      await this.notificationStorageService.storeNotification(
        userId,
        event,
        data,
      );
    } catch (error) {
      this.logger.error(`Notification send to user failed: ${error.message}`);
    }
  }

  @SubscribeMessage('mark-notification-read')
  async handleMarkAsRead(_client: Socket, notificationId: number) {
    try {
      await this.notificationStorageService.markAsRead(notificationId);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  @SubscribeMessage('mark-all-notifications-read')
  async handleMarkAllAsRead(client: Socket) {
    const payload = this.authenticate(client);

    if (!payload) {
      return { success: false, error: 'Authentication required' };
    }

    try {
      await this.notificationStorageService.markAllAsRead(payload.id);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}
