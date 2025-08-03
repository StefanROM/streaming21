'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, Users, DollarSign, BarChart3, Headphones } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Ultra Low Latency',
    description: 'Stream with less than 1 second delay. Your audience sees action as it happens.',
    color: 'from-yellow-400 to-orange-500',
  },
  {
    icon: Shield,
    title: 'Secure & Reliable',
    description: 'Enterprise-grade infrastructure ensures your streams are always protected.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Community Tools',
    description: 'Built-in chat, moderation, and engagement features to grow your audience.',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: DollarSign,
    title: 'Monetization',
    description: 'Multiple revenue streams including donations, subscriptions, and sponsorships.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Track your growth with detailed insights about viewers and engagement.',
    color: 'from-indigo-400 to-purple-500',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our team is always here to help you succeed with your streaming journey.',
    color: 'from-pink-400 to-rose-500',
  },
];

export default function Features() {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
              Succeed
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We provide all the tools and features you need to build a thriving streaming community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group relative"
            >
              <div className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300 pointer-events-none`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}