'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { BarChart3, TrendingUp, Users, Eye, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StatisticsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Statistics</h2>
            <p className="text-gray-400">Track your streaming performance and growth</p>
          </div>
          <div className="flex items-center space-x-3">
            <select className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>All time</option>
            </select>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Eye, label: 'Total Views', value: '45.2K', change: '+12.5%' },
            { icon: Users, label: 'New Followers', value: '1,234', change: '+8.7%' },
            { icon: Calendar, label: 'Stream Days', value: '23', change: '+15.0%' },
            { icon: TrendingUp, label: 'Engagement Rate', value: '4.8%', change: '+2.3%' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-purple-400" />
                <span className={`text-sm font-medium ${
                  stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
        >
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-purple-400" />
            Viewer Analytics
          </h3>
          <div className="h-64 flex items-center justify-center">
            <p className="text-gray-500">Chart visualization coming soon...</p>
          </div>
        </motion.div>

        {/* Recent Streams */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 mt-6"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Recent Streams Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 text-sm">
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Duration</th>
                  <th className="pb-3">Peak Viewers</th>
                  <th className="pb-3">Avg. Viewers</th>
                  <th className="pb-3">New Followers</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {[
                  { date: '2025-08-01', duration: '3h 24m', peak: '127', avg: '89', followers: '+12' },
                  { date: '2025-07-30', duration: '2h 45m', peak: '94', avg: '72', followers: '+8' },
                  { date: '2025-07-28', duration: '4h 10m', peak: '156', avg: '98', followers: '+23' },
                ].map((stream, index) => (
                  <tr key={index} className="border-t border-gray-700">
                    <td className="py-3">{stream.date}</td>
                    <td className="py-3">{stream.duration}</td>
                    <td className="py-3">{stream.peak}</td>
                    <td className="py-3">{stream.avg}</td>
                    <td className="py-3 text-green-400">{stream.followers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}