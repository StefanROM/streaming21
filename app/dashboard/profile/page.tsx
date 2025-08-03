'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { User, Camera, Save } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Profile Settings</h2>
          <p className="text-gray-400">Manage your public profile information</p>
        </div>

        {/* Profile Form */}
        <div className="space-y-6">
          {/* Avatar Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Profile Picture</h3>
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <User size={40} className="text-white" />
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-purple-600 rounded-full text-white hover:bg-purple-700 transition-colors">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <p className="text-gray-300 mb-2">Upload a profile picture</p>
                <p className="text-sm text-gray-500">JPG, PNG or GIF. Max 5MB.</p>
              </div>
            </div>
          </motion.div>

          {/* Profile Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Profile Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Display Name</label>
                <input
                  type="text"
                  placeholder="Your display name"
                  className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
                <textarea
                  rows={4}
                  placeholder="Tell viewers about yourself..."
                  className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white resize-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Twitter</label>
                  <input
                    type="text"
                    placeholder="@username"
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Discord</label>
                  <input
                    type="text"
                    placeholder="username#0000"
                    className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center space-x-2"
          >
            <Save size={18} />
            <span>Save Changes</span>
          </motion.button>
        </div>
      </div>
    </DashboardLayout>
  );
}