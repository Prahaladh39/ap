'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageIntro() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="fixed inset-0 z-[300] bg-secondary flex items-center justify-center"
        >
          <div className="text-center">
            {/* Logo reveal */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              className="mb-6"
            >
              <div className="w-16 h-16 bg-primary mx-auto flex items-center justify-center">
                <span className="text-white font-sans font-bold text-xl">AP</span>
              </div>
            </motion.div>

            {/* Text reveal */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="text-white/80 font-sans text-sm tracking-[0.3em] uppercase">
                A.P. Electronics
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <span className="text-white/30 font-sans text-xs tracking-[0.2em] uppercase block mt-2">
                Engineering Safety Since 1996
              </span>
            </motion.div>

            {/* Loading line */}
            <motion.div className="mt-8 w-32 h-px bg-white/10 mx-auto overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, delay: 0.3, ease: 'easeInOut' }}
                className="w-full h-full bg-primary"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
