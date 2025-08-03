'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Video, Upload, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function VideosPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Your Videos</h2>
            <p className="text-gray-400">Manage your past streams and uploads</p>
          </div>
          <div className="flex items-center space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gray-700/50 text-white rounded-lg font-medium hover:bg-gray-700/70 transition-all flex items-center space-x-2"
            >
              <Filter size={18} />
              <span>Filter</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center space-x-2"
            >
              <Upload size={18} />
              <span>Upload</span>
            </motion.button>
          </div>
        </div>

        {/* Empty State */}
        <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-12">
          <div className="text-center">
            <div className="w-20 h-20 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video size={40} className="text-gray-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No videos yet</h3>
            <p className="text-gray-400 mb-6">Your past streams and uploads will appear here</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
            >
              Start Streaming
            </motion.button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}