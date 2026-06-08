import { Injectable, Logger } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import type { NotificationPayload, SessionUser } from '@sbk/shared-types';

/**
 * Clients connect with `auth.token` (JWT access token). They auto-join a room
 * named after their userId so the server can fan-out to specific users.
 */
@Injectable()
@WebSocketGateway({ cors: { origin: '*', credentials: true } })
export class NotificationsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server!: Server;
  private readonly logger = new Logger('Notifications');

  constructor(private readonly jwt: JwtService) {}

  async handleConnection(client: Socket) {
    const token = (client.handshake.auth?.token as string | undefined) ?? '';
    try {
      const payload = await this.jwt.verifyAsync<SessionUser>(token, {
        secret: process.env.JWT_ACCESS_SECRET,
      });
      client.data.user = payload;
      client.join(`user:${payload.id}`);
    } catch {
      client.disconnect(true);
    }
  }

  handleDisconnect(client: Socket) {
    this.logger.debug(`disconnect ${client.id}`);
  }

  @SubscribeMessage('ping')
  ping(@ConnectedSocket() c: Socket, @MessageBody() body: unknown) {
    return { pong: true, echo: body, at: Date.now() };
  }

  pushToUser(userId: string, payload: NotificationPayload) {
    this.server.to(`user:${userId}`).emit('notification', payload);
  }
}
