'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Settings, Bell, Shield, Key, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Account Settings</h2>
          <p className="text-gray-400">Manage your account preferences and security</p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-purple-400" />
              Notifications
            </h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300">Email notifications</p>
                  <p className="text-sm text-gray-500">Receive updates about your streams</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300">New follower alerts</p>
                  <p className="text-sm text-gray-500">Get notified when someone follows you</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300">Stream milestones</p>
                  <p className="text-sm text-gray-500">Celebrate viewer milestones</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </label>
            </div>
          </motion.div>

          {/* Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Eye className="w-5 h-5 mr-2 text-purple-400" />
              Privacy
            </h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300">Profile visibility</p>
                  <p className="text-sm text-gray-500">Make your profile public</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300">Show stream history</p>
                  <p className="text-sm text-gray-500">Display past streams on your profile</p>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </label>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-purple-400" />
              Security
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Key className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-gray-300">Change password</p>
                    <p className="text-sm text-gray-500">Last changed 30 days ago</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors">
                  Update
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-gray-300">Two-factor authentication</p>
                    <p className="text-sm text-gray-500">Add an extra layer of security</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  Enable
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}