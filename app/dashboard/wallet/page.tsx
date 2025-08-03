'use client';

import DashboardLayout from '@/components/DashboardLayout';
import { Wallet, DollarSign, ArrowUpRight, ArrowDownRight, CreditCard, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WalletPage() {
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Wallet</h2>
          <p className="text-gray-400">Manage your earnings and transactions</p>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <Wallet className="w-8 h-8" />
              <TrendingUp className="w-5 h-5" />
            </div>
            <p className="text-sm opacity-80 mb-1">Available Balance</p>
            <p className="text-3xl font-bold">$1,234.56</p>
            <p className="text-sm opacity-80 mt-2">+12.5% from last month</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="w-8 h-8 text-green-400" />
              <ArrowUpRight className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">This Month</p>
            <p className="text-3xl font-bold text-white">$423.50</p>
            <p className="text-sm text-gray-400 mt-2">23 transactions</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <CreditCard className="w-8 h-8 text-blue-400" />
              <ArrowDownRight className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Pending</p>
            <p className="text-3xl font-bold text-white">$89.00</p>
            <p className="text-sm text-gray-400 mt-2">Processes in 3 days</p>
          </motion.div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl p-6 text-left hover:shadow-lg hover:shadow-purple-500/25 transition-all"
          >
            <ArrowUpRight className="w-8 h-8 mb-2" />
            <h3 className="text-lg font-semibold mb-1">Withdraw Funds</h3>
            <p className="text-sm opacity-80">Transfer earnings to your bank account</p>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-xl p-6 text-left hover:bg-gray-800/70 transition-all"
          >
            <CreditCard className="w-8 h-8 mb-2 text-purple-400" />
            <h3 className="text-lg font-semibold text-white mb-1">Payment Methods</h3>
            <p className="text-sm text-gray-400">Manage your payout preferences</p>
          </motion.button>
        </div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {[
              { type: 'donation', user: 'CoolViewer123', amount: '+$25.00', time: '2 hours ago' },
              { type: 'subscription', user: 'StreamFan456', amount: '+$4.99', time: '5 hours ago' },
              { type: 'donation', user: 'GenerousUser', amount: '+$50.00', time: 'Yesterday' },
              { type: 'withdrawal', user: 'Bank Transfer', amount: '-$200.00', time: '3 days ago' },
            ].map((transaction, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'withdrawal' ? 'bg-red-500/20' : 'bg-green-500/20'
                  }`}>
                    {transaction.type === 'withdrawal' ? (
                      <ArrowUpRight className="w-5 h-5 text-red-400" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-white font-medium">{transaction.user}</p>
                    <p className="text-sm text-gray-400">{transaction.time}</p>
                  </div>
                </div>
                <p className={`font-semibold ${
                  transaction.amount.startsWith('+') ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}