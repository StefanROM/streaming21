'use client';

import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { createClient } from '@/lib/supabase/client';
import { 
  Radio, 
  Settings, 
  Save, 
  Users, 
  Heart, 
  UserCheck, 
  MessageCircle,
  Clock,
  Ban,
  Target,
  Hash,
  Globe,
  Gamepad2,
  Filter,
  MoreVertical,
  Send,
  Smile,
  Gift,
  AlertCircle,
  Eye,
  Copy,
  RefreshCw,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import Hls from 'hls.js';

interface StreamSettings {
  title: string;
  category: string;
  tags: string[];
  slowMode: boolean;
  followersOnly: boolean;
  subscribersOnly: boolean;
  emotesOnly: boolean;
  ageRestriction: boolean;
}

export default function LiveSettingsPage() {
  const [isLive, setIsLive] = useState(false);
  const [streamStats, setStreamStats] = useState({
    viewers: 0,
    followers: 0,
    subs: 0,
    duration: '00:00:00'
  });
  const [streamSettings, setStreamSettings] = useState<StreamSettings>({
    title: 'Playing Premier, How many cheaters?',
    category: 'Counter-Strike 2',
    tags: ['English', 'chill', 'fps', 'gaming', 'fun'],
    slowMode: false,
    followersOnly: false,
    subscribersOnly: false,
    emotesOnly: false,
    ageRestriction: false
  });
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [profile, setProfile] = useState<any>(null);
  const [streamKey, setStreamKey] = useState('');
  const [copied, setCopied] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const supabase = createClient();

  useEffect(() => {
    loadUserData();
    checkStreamStatus();
    const interval = setInterval(checkStreamStatus, 5000); // Check every 5 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isLive && profile?.username) {
      initializeStream();
    }
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [isLive, profile]);

  const loadUserData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      setProfile(profileData);
      setStreamKey(profileData?.stream_key || '');
    }
  };

  const checkStreamStatus = async () => {
    if (!profile) return;
    
    try {
      // Check with your Node.js server
      const response = await fetch(`${process.env.NEXT_PUBLIC_VPS_URL}:3001/api/streams/active`);
      const data = await response.json();
      
      const activeStream = data.streams.find((s: any) => s.streamKey === profile.stream_key);
      setIsLive(!!activeStream);
      
      if (activeStream) {
        // Calculate duration
        const startTime = new Date(activeStream.startedAt).getTime();
        const duration = Date.now() - startTime;
        const hours = Math.floor(duration / 3600000);
        const minutes = Math.floor((duration % 3600000) / 60000);
        const seconds = Math.floor((duration % 60000) / 1000);
        
        setStreamStats({
          viewers: activeStream.viewerCount || 0,
          followers: profile.follower_count || 0,
          subs: profile.subscriber_count || 0,
          duration: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        });
      }
    } catch (error) {
      console.error('Error checking stream status:', error);
    }
  };

  const initializeStream = () => {
    if (!videoRef.current || !profile?.username) return;

    const streamUrl = `${process.env.NEXT_PUBLIC_VPS_URL}:8080/hls/${profile.stream_key}.m3u8`;
    
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      
      hls.loadSource(streamUrl);
      hls.attachMedia(videoRef.current);
      
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        videoRef.current?.play();
      });
      
      hls.on(Hls.Events.ERROR, (event: any, data: { fatal: any; }) => {
        if (data.fatal) {
          console.error('HLS Error:', data);
        }
      });
      
      hlsRef.current = hls;
    } else if (videoRef.current.canPlayType('application/vnd.apple.mpegurl')) {
      videoRef.current.src = streamUrl;
    }
  };

  const copyStreamKey = () => {
    navigator.clipboard.writeText(streamKey);
    setCopied(true);
    toast.success('Stream key copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    // Add message to chat (mock for now)
    setChatMessages([...chatMessages, {
      id: Date.now(),
      user: profile?.username || 'User',
      message: chatInput,
      timestamp: new Date()
    }]);
    setChatInput('');
  };

  const toggleSetting = (setting: keyof StreamSettings) => {
    if (setting === 'slowMode' || setting === 'followersOnly' || setting === 'subscribersOnly' || setting === 'emotesOnly' || setting === 'ageRestriction') {
      setStreamSettings(prev => ({
        ...prev,
        [setting]: !prev[setting]
      }));
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-full -mx-6 -mt-6">
        {/* Top Bar */}
        <div className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center">
              <Radio className="w-5 h-5 mr-2 text-purple-400" />
              Stream Manager
            </h2>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 bg-gray-700/50 text-white rounded-lg hover:bg-gray-700/70 transition-colors flex items-center space-x-2">
                <RefreshCw size={16} />
                <span>Refresh</span>
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center space-x-2">
                <Save size={16} />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 p-4">
          {/* Left Column - Session Info & Stream Preview */}
          <div className="col-span-12 lg:col-span-4 space-y-4">
            {/* Session Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 text-purple-400" />
                  Session Info
                </h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  isLive 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-gray-600/20 text-gray-400 border border-gray-600/30'
                }`}>
                  {isLive ? 'LIVE' : 'OFFLINE'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 text-sm mb-1">
                    <Eye size={14} className="mr-1" />
                    Viewers
                  </div>
                  <p className="text-xl font-bold text-white">{isLive ? streamStats.viewers : '-'}</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 text-sm mb-1">
                    <Users size={14} className="mr-1" />
                    Followers
                  </div>
                  <p className="text-xl font-bold text-white">{isLive ? streamStats.followers : '-'}</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 text-sm mb-1">
                    <Heart size={14} className="mr-1" />
                    Sub Count
                  </div>
                  <p className="text-xl font-bold text-white">{isLive ? streamStats.subs : '-'}</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3">
                  <div className="flex items-center text-gray-400 text-sm mb-1">
                    <Clock size={14} className="mr-1" />
                    Time Live
                  </div>
                  <p className="text-xl font-bold text-white">{isLive ? streamStats.duration : '-'}</p>
                </div>
              </div>
            </motion.div>

            {/* Stream Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-4"
            >
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Radio className="w-5 h-5 mr-2 text-purple-400" />
                Stream Preview
              </h3>
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                {isLive ? (
                  <video
                    ref={videoRef}
                    className="w-full h-full"
                    controls
                    autoPlay
                    muted
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-green-500 mb-4">OFFLINE</div>
                      <p className="text-gray-400">{profile?.username || 'User'} is offline</p>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Stream Key Info */}
              <div className="mt-3 p-3 bg-gray-900/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex-1 mr-2">
                    <p className="text-xs text-gray-400 mb-1">Stream Key</p>
                    <p className="text-sm font-mono text-gray-300">
                      {streamKey.substring(0, 8)}...{streamKey.substring(streamKey.length - 4)}
                    </p>
                  </div>
                  <button
                    onClick={copyStreamKey}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    {copied ? <UserCheck size={16} className="text-green-400" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">Activity Feed</h3>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Filter size={16} />
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <p className="text-sm text-gray-500 text-center py-8">No recent activity</p>
              </div>
            </motion.div>
          </div>

          {/* Middle Column - Chat */}
          <div className="col-span-12 lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl h-full flex flex-col"
            >
              <div className="p-4 border-b border-gray-700">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2 text-purple-400" />
                  Chat
                </h3>
              </div>
              
              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-2">
                {chatMessages.length > 0 ? (
                  chatMessages.map((msg) => (
                    <div key={msg.id} className="text-sm">
                      <span className="font-semibold text-purple-400">{msg.user}:</span>
                      <span className="text-gray-300 ml-2">{msg.message}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center">Chat messages will appear here</p>
                )}
              </div>
              
              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-700">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Send a message"
                    className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    type="button"
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <Smile size={20} />
                  </button>
                  <button
                    type="submit"
                    className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Right Column - Stream Info & Channel Actions */}
          <div className="col-span-12 lg:col-span-4 space-y-4">
            {/* Stream Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-purple-400" />
                  Stream Info
                </h3>
                <button className="px-3 py-1 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors">
                  Edit
                </button>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Title</p>
                  <p className="text-white">{streamSettings.title}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Category</p>
                  <div className="flex items-center space-x-2">
                    <Gamepad2 size={16} className="text-purple-400" />
                    <p className="text-white">{streamSettings.category}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {streamSettings.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Channel Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-4"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2 text-purple-400" />
                Channel Actions
              </h3>
              
              <div className="space-y-3">
                <button 
                  onClick={() => toggleSetting('slowMode')}
                  className="w-full flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/70 transition-colors"
                >
                  <span className="text-gray-300">Slow mode</span>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
                
                <button 
                  onClick={() => toggleSetting('followersOnly')}
                  className="w-full flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/70 transition-colors"
                >
                  <span className="text-gray-300">Followers-only chat</span>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
                
                <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                  <span className="text-gray-300">Subscribers-only chat</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={streamSettings.subscribersOnly}
                      onChange={() => toggleSetting('subscribersOnly')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                  <span className="text-gray-300">Emotes-only chat</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={streamSettings.emotesOnly}
                      onChange={() => toggleSetting('emotesOnly')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>
                
                <button className="w-full flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/70 transition-colors">
                  <span className="text-gray-300">Account age restriction</span>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
                
                <button className="w-full flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/70 transition-colors">
                  <span className="text-gray-300">Banned words</span>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
                
                <div className="pt-2 border-t border-gray-700">
                  <button className="w-full flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/70 transition-colors text-gray-400">
                    <span>Host Channel</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
                
                <button className="w-full flex items-center justify-between p-3 bg-gray-900/50 rounded-lg hover:bg-gray-900/70 transition-colors">
                  <span className="text-gray-300">Set goals</span>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
              </div>
            </motion.div>

            {/* Mod Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">Mod Actions</h3>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Filter size={16} />
                </button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <p className="text-sm text-gray-500 text-center py-8">No mod actions</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}