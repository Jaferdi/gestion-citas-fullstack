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
      } else if (role === 'ciudadano') {
        client.join(`user-${id}`);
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

  sendToStaff(staffId: number, event: string, data: any) {
    this.server.to(`staff-${staffId}`).emit(event, data);
  }

  sendToAllStaff(event: string, data: any) {
    this.server.to('all-staff').emit(event, data);
  }

  sendToUser(userId: number, event: string, data: any) {
    this.server.to(`user-${userId}`).emit(event, data);
  }
}
