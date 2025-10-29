'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { WifiOff, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function OfflinePage() {
  const handleRefresh = () => {
    window.location.reload();
  };

  const handleGoHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center p-4">
      <motion.div
        className="text-center max-w-md mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 300 }}
        >
          <WifiOff className="w-24 h-24 text-primary-500 mx-auto mb-4" />
        </motion.div>

        <h1 className="text-4xl font-bold text-white mb-4">
          You're Offline
        </h1>
        
        <p className="text-xl text-white/70 mb-8">
          It looks like you've lost your connection. Don't worry, your progress is saved locally!
        </p>

        <div className="space-y-4">
          <Button
            size="lg"
            variant="primary"
            icon={<RefreshCw className="w-5 h-5" />}
            onClick={handleRefresh}
            className="w-full"
          >
            Try Again
          </Button>
          
          <Button
            size="lg"
            variant="glass"
            icon={<Home className="w-5 h-5" />}
            onClick={handleGoHome}
            className="w-full"
          >
            Go Home
          </Button>
        </div>

        <div className="mt-8 p-4 bg-glass-white/10 backdrop-blur-md rounded-xl border border-white/20">
          <h3 className="text-lg font-semibold text-white mb-2">
            Offline Features
          </h3>
          <ul className="text-sm text-white/70 space-y-1">
            <li>• Your game progress is saved locally</li>
            <li>• Play practice modes without internet</li>
            <li>• View cached leaderboards</li>
            <li>• Your achievements are preserved</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
