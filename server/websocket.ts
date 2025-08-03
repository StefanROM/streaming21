import { Server as HTTPServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import axios from 'axios';

interface ChatMessage {
  id: string;
  content: string;
  userId: string;
  username: string;
  streamKey: string;
  timestamp: Date;
  color?: string;
}

interface JoinStreamData {
  streamKey: string;
  userId?: string;
  username?: string;
  token?: string;
}

export function setupWebSocket(httpServer: HTTPServer): SocketIOServer {
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      credentials: true
    }
  });
  
  // Middleware to verify user tokens
  io.use(async (socket, next) => {
    const token = socket.handshake.auth.token;
    
    if (token) {
      try {
        // Verify token with Next.js API
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify`,
          { token },
          {
            headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
          }
        );
        
        if (response.data.valid) {
          socket.data.user = response.data.user;
        }
      } catch (error) {
        console.error('Token verification failed:', error);
      }
    }
    
    next();
  });
  
  io.on('connection', (socket) => {
    console.log(`🔌 Client connected: ${socket.id}`);
    
    // Join a stream's chat room
    socket.on('join-stream', async (data: JoinStreamData) => {
      const { streamKey } = data;
      const roomName = `stream:${streamKey}`;
      
      // Leave any previous rooms
      const rooms = Array.from(socket.rooms);
      rooms.forEach(room => {
        if (room !== socket.id && room.startsWith('stream:')) {
          socket.leave(room);
        }
      });
      
      // Join new room
      socket.join(roomName);
      socket.data.currentStream = streamKey;
      
      console.log(`👥 ${socket.data.user?.username || 'Anonymous'} joined stream: ${streamKey}`);
      
      // Send recent chat history
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_APP_URL}/api/streams/${streamKey}/messages`,
          {
            headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
          }
        );
        
        socket.emit('chat-history', response.data.messages);
      } catch (error) {
        console.error('Failed to fetch chat history:', error);
      }
      
      // Notify others that someone joined
      socket.to(roomName).emit('user-joined', {
        username: socket.data.user?.username || 'Anonymous',
        timestamp: new Date()
      });
    });
    
    // Handle chat messages
    socket.on('send-message', async (data: { content: string; streamKey: string }) => {
      if (!socket.data.user) {
        socket.emit('error', { message: 'Authentication required to send messages' });
        return;
      }
      
      const { content, streamKey } = data;
      const roomName = `stream:${streamKey}`;
      
      // Validate message
      if (!content || content.trim().length === 0 || content.length > 500) {
        socket.emit('error', { message: 'Invalid message' });
        return;
      }
      
      // Create message object
      const message: ChatMessage = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        content: content.trim(),
        userId: socket.data.user.id,
        username: socket.data.user.username,
        streamKey,
        timestamp: new Date(),
        color: socket.data.user.color || '#FFFFFF'
      };
      
      // Save message to database via Next.js API
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_APP_URL}/api/streams/${streamKey}/messages`,
          message,
          {
            headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
          }
        );
        
        // Broadcast message to all users in the stream
        io.to(roomName).emit('new-message', message);
      } catch (error) {
        console.error('Failed to save message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });
    
    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`🔌 Client disconnected: ${socket.id}`);
      
      if (socket.data.currentStream) {
        const roomName = `stream:${socket.data.currentStream}`;
        socket.to(roomName).emit('user-left', {
          username: socket.data.user?.username || 'Anonymous',
          timestamp: new Date()
        });
      }
    });
    
    // Streamer-only events
    socket.on('stream-update', async (data: { streamKey: string; title?: string; category?: string }) => {
      if (!socket.data.user) {
        socket.emit('error', { message: 'Authentication required' });
        return;
      }
      
      // Verify the user owns this stream
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_APP_URL}/api/streams/verify-owner`,
          { 
            streamKey: data.streamKey,
            userId: socket.data.user.id 
          },
          {
            headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
          }
        );
        
        if (response.data.isOwner) {
          // Broadcast update to all viewers
          io.to(`stream:${data.streamKey}`).emit('stream-info-updated', {
            title: data.title,
            category: data.category,
            timestamp: new Date()
          });
        }
      } catch (error) {
        console.error('Failed to verify stream owner:', error);
      }
    });
  });
  
  return io;
}