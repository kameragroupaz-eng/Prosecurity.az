import React from 'react';
import { Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 bg-[#07090e] z-50 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle glowing tech rings */}
          <div className="absolute w-[400px] h-[400px] border border-amber-500/10 rounded-full animate-ping opacity-25" />
          <div className="absolute w-[600px] h-[600px] border border-amber-500/5 rounded-full animate-pulse opacity-10" />

          <div className="relative flex flex-col items-center">
            {/* Spinning Golden Shield Logo */}
            <motion.div
              initial={{ scale: 0.8, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative p-6 bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.15)] flex items-center justify-center"
            >
              <Shield className="w-16 h-16 text-amber-400 stroke-[1.5]" />
              <div className="absolute inset-0 rounded-3xl border border-amber-500/20 animate-pulse" />
            </motion.div>

            {/* Typography */}
            <h1 className="mt-8 font-sans text-2xl tracking-[0.25em] font-bold text-white uppercase text-center">
              PRO<span className="text-amber-400">SECURITY</span>.AZ
            </h1>
            <p className="mt-2 font-mono text-xs tracking-wider text-gray-500 uppercase">
              Secure Operations & Intelligence
            </p>

            {/* Simulated hardware line-loader */}
            <div className="w-48 h-1 bg-gray-900 rounded-full mt-8 overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="w-1/2 h-full bg-gradient-to-r from-amber-500 to-yellow-300 shadow-[0_0_8px_#f59e0b]"
              />
            </div>
          </div>

          <div className="absolute bottom-8 font-mono text-[9px] text-gray-600 uppercase tracking-widest">
            Protected and Maintained by Memmedoff
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
