'use client';

import { io, Socket } from 'socket.io-client';
import { getAccessToken } from './auth-client';

let socket: Socket | null = null;

export function getSocket() {
  if (typeof window === 'undefined') return null;
  if (socket) return socket;
  const token = getAccessToken();
  if (!token) return null;
  socket = io(process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:3001', {
    auth: { token },
    transports: ['websocket'],
  });
  return socket;
}

export function closeSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
