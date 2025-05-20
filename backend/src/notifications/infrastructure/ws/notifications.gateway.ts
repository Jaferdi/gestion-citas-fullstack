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
interface JwtPayloadCustom extends jwt.JwtPayload {
  userId: number;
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

  handleConnection(client: Socket) {
    const token = client.handshake.auth?.token;

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      this.logger.error('JWT_SECRET is not defined');
      client.disconnect();
      return;
    }

    try {
      const payload = jwt.verify(token, secret) as JwtPayloadCustom;
      const { userId, staffId } = payload;

      client.join(`user-${userId}`);
      if (staffId) {
        client.join(`staff-${staffId}`);
        client.join('all-staff');
      }
    } catch (err) {
      client.disconnect();
      this.logger.warn(`Invalid token for client ${client.id}`);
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

  // Send notification to specific staff member
  sendToStaff(staffId: number, event: string, data: any) {
    this.server.to(`staff-${staffId}`).emit(event, data);
  }

  // Send notification to all staff members
  sendToAllStaff(event: string, data: any) {
    this.server.to('all-staff').emit(event, data);
  }

  // Send notification to specific user
  sendToUser(userId: number, event: string, data: any) {
    this.server.to(`user-${userId}`).emit(event, data);
  }
}
