import { Express } from 'express';
import axios from 'axios';
import { activeStreams } from './index';

interface RtmpAuthBody {
  call: 'publish' | 'publish_done' | 'play' | 'play_done';
  addr: string;
  clientid: string;
  app: string;
  flashVer: string;
  swfUrl: string;
  tcUrl: string;
  pageUrl: string;
  name: string; // Stream key
}

export function setupRtmpAuth(app: Express) {
  // RTMP authentication endpoint
  app.post('/rtmp/auth', async (req, res) => {
    console.log('RTMP Auth Request:', req.body);
    
    const { call, name: streamKey, addr } = req.body as RtmpAuthBody;
    
    try {
      switch (call) {
        case 'publish':
          // Verify stream key with Next.js API
          const authResponse = await axios.post(
            `${process.env.NEXT_PUBLIC_APP_URL}/api/streams/verify`,
            { streamKey },
            {
              headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
            }
          );
          
          if (authResponse.data.valid) {
            const { userId } = authResponse.data;
            
            // Store active stream
            activeStreams.set(streamKey, {
              userId,
              streamKey,
              viewerCount: 0,
              startedAt: new Date()
            });
            
            // Notify Next.js API that stream started
            await axios.post(
              `${process.env.NEXT_PUBLIC_APP_URL}/api/streams/status`,
              { 
                streamKey, 
                status: 'live',
                userId 
              },
              {
                headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
              }
            );
            
            console.log(`✅ Stream authorized: ${streamKey} from ${addr}`);
            res.status(200).send('OK');
          } else {
            console.log(`❌ Invalid stream key: ${streamKey}`);
            res.status(403).send('Forbidden');
          }
          break;
          
        case 'publish_done':
          // Stream ended
          const stream = activeStreams.get(streamKey);
          if (stream) {
            activeStreams.delete(streamKey);
            
            // Notify Next.js API that stream ended
            await axios.post(
              `${process.env.NEXT_PUBLIC_APP_URL}/api/streams/status`,
              { 
                streamKey, 
                status: 'offline',
                userId: stream.userId 
              },
              {
                headers: { 'x-internal-secret': process.env.INTERNAL_API_SECRET }
              }
            );
            
            console.log(`📴 Stream ended: ${streamKey}`);
          }
          res.status(200).send('OK');
          break;
          
        case 'play':
          // Someone started watching
          console.log(`👁️ Viewer connected to stream: ${streamKey} from ${addr}`);
          res.status(200).send('OK');
          break;
          
        case 'play_done':
          // Someone stopped watching
          console.log(`👋 Viewer disconnected from stream: ${streamKey}`);
          res.status(200).send('OK');
          break;
          
        default:
          res.status(200).send('OK');
      }
    } catch (error) {
      console.error('RTMP Auth Error:', error);
      res.status(403).send('Forbidden');
    }
  });
  
  // Endpoint to get all active streams
  app.get('/api/streams/active', (req, res) => {
    const streams = Array.from(activeStreams.entries()).map(([key, data]) => ({
      ...data
    }));
    res.json({ streams });
  });
}