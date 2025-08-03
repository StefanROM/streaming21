'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { createClient } from '@/lib/supabase/client';
import { 
  Users, 
  Eye, 
  Clock, 
  TrendingUp, 
  Copy, 
  CheckCircle,
  Radio,
  Settings,
  ExternalLink,
  AlertCircle
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({
    totalViews: 0,
    totalFollowers: 0,
    totalStreamTime: 0,
    averageViewers: 0,
  });
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Get profile with stream key
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      setProfile(profileData);

      // Get streaming stats (mock data for now)
      setStats({
        totalViews: 15420,
        totalFollowers: 1234,
        totalStreamTime: 156,
        averageViewers: 89,
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const formatStreamKey = (key: string) => {
    return `${key.slice(0, 8)}...${key.slice(-8)}`;
  };

  const statCards = [
    {
      title: 'Total Views',
      value: stats.totalViews.toLocaleString(),
      icon: Eye,
      color: 'from-blue-500 to-cyan-500',
      trend: '+12.5%',
    },
    {
      title: 'Followers',
      value: stats.totalFollowers.toLocaleString(),
      icon: Users,
      color: 'from-purple-500 to-pink-500',
      trend: '+5.2%',
    },
    {
      title: 'Stream Hours',
      value: `${stats.totalStreamTime}h`,
      icon: Clock,
      color: 'from-orange-500 to-red-500',
      trend: '+18.7%',
    },
    {
      title: 'Avg. Viewers',
      value: stats.averageViewers.toString(),
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      trend: '+8.4%',
    },
  ];

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          Welcome back, {profile?.username || 'Streamer'}! 👋
        </h2>
        <p className="text-gray-400">
          Here's your streaming overview. Ready to go live?
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Stream Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Stream Configuration</h3>
            <Radio className="w-6 h-6 text-purple-400" />
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400">Stream Server</label>
              <div className="flex items-center space-x-2 mt-1">
                <input
                  type="text"
                  value={profile?.stream_url?.split('/live/')[0] + '/live' || ''}
                  readOnly
                  className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => copyToClipboard(profile?.stream_url?.split('/live/')[0] + '/live' || '')}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Copy size={18} />
                </motion.button>
              </div>
            </div>
            
            <div>
              <label className="text-sm text-gray-400">Stream Key</label>
              <div className="flex items-center space-x-2 mt-1">
                <input
                  type="text"
                  value={profile?.stream_key ? formatStreamKey(profile.stream_key) : ''}
                  readOnly
                  className="flex-1 px-3 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white text-sm font-mono"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => copyToClipboard(profile?.stream_key || '')}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  {copied ? <CheckCircle size={18} className="text-green-400" /> : <Copy size={18} />}
                </motion.button>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <div className="flex items-start space-x-2">
              <AlertCircle size={16} className="text-yellow-400 mt-0.5" />
              <p className="text-xs text-yellow-300">
                Keep your stream key private. Anyone with this key can stream to your channel.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Quick Actions</h3>
            <Settings className="w-6 h-6 text-purple-400" />
          </div>

          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center space-x-2"
            >
              <Radio size={18} />
              <span>Start Streaming</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg font-medium hover:bg-gray-700/70 transition-all flex items-center justify-center space-x-2"
            >
              <Settings size={18} />
              <span>Stream Settings</span>
            </motion.button>

            <motion.a
              href={`/stream/${profile?.username}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-4 py-3 bg-gray-700/50 text-white rounded-lg font-medium hover:bg-gray-700/70 transition-all flex items-center justify-center space-x-2"
            >
              <ExternalLink size={18} />
              <span>View Channel</span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (index + 3) }}
            whileHover={{ y: -5 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon size={24} className="text-white" />
              </div>
              <span className="text-xs text-green-400 font-medium">{stat.trend}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-gray-400 mt-1">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { time: '2 hours ago', event: 'Stream ended', duration: '3h 24m', viewers: '127 peak viewers' },
            { time: 'Yesterday', event: 'New follower milestone', duration: null, viewers: '1,200 followers' },
            { time: '3 days ago', event: 'Stream ended', duration: '2h 45m', viewers: '89 peak viewers' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
              <div>
                <p className="text-white font-medium">{activity.event}</p>
                <p className="text-sm text-gray-400">{activity.time}</p>
              </div>
              <div className="text-right">
                {activity.duration && <p className="text-sm text-gray-300">{activity.duration}</p>}
                <p className="text-sm text-gray-400">{activity.viewers}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </DashboardLayout>
  );
}