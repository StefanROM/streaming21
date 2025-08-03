import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import dotenv from 'dotenv';
import { setupWebSocket } from './websocket';
import { setupRtmpAuth } from './rtmp-auth';

// Load environment variables
dotenv.config({ path: '../.env.local' });

const app = express();
const httpServer = createServer(app);
const PORT = process.env.SERVER_PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Setup RTMP authentication routes
setupRtmpAuth(app);

// Setup WebSocket server
const io = setupWebSocket(httpServer);

// Store active streams in memory (in production, use Redis)
export const activeStreams = new Map<string, {
  userId: string;
  streamKey: string;
  viewerCount: number;
  startedAt: Date;
}>();

// Viewer count endpoint
app.get('/api/streams/:streamKey/viewers', (req, res) => {
  const stream = activeStreams.get(req.params.streamKey);
  res.json({ viewerCount: stream?.viewerCount || 0 });
});

// Update viewer count
app.post('/api/streams/:streamKey/viewers', (req, res) => {
  const { action } = req.body; // 'join' or 'leave'
  const stream = activeStreams.get(req.params.streamKey);
  
  if (stream) {
    if (action === 'join') {
      stream.viewerCount++;
    } else if (action === 'leave' && stream.viewerCount > 0) {
      stream.viewerCount--;
    }
    
    // Emit viewer count update to all clients
    io.to(`stream:${req.params.streamKey}`).emit('viewerCount', stream.viewerCount);
  }
  
  res.json({ success: true });
});

// Start server
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📺 RTMP auth endpoint: http://localhost:${PORT}/rtmp/auth`);
  console.log(`🔌 WebSocket server ready`);
});