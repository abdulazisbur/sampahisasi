import { io, Socket } from 'socket.io-client';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

let socket = null;

export function getSocket() {
    if (!socket) {
        socket = io(API_URL, {
            autoConnect: false,
            transports: ['websocket'],
        });
    }
    return socket;
}

export function connectSocket() {
    const s = getSocket();
    if (!s.connected) {
        s.connect();
    }
    return s;
}

export function disconnectSocket() {
    if (socket && socket.connected) {
        socket.disconnect();
    }
}
