import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity } from 'lucide-react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [textIndex, setTextIndex] = useState(0);
  const words = ['TRAIN.', 'COMPETE.', 'ACHIEVE GREATNESS.'];

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setTextIndex((prev) => {
        if (prev < words.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 600);

    const finishTimeout = setTimeout(() => {
      onComplete();
    }, 2200);

    return () => {
      clearInterval(wordInterval);
      clearTimeout(finishTimeout);
    };
  }, [onComplete]);

  return (
    <div id="loader-overlay" className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-brand-dark">
      {/* Background neon pulses */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.15),transparent_60%)] animate-pulse-glow" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Soccer Ball container */}
        <motion.div
          id="loader-soccer-ball"
          animate={{
            rotate: 360,
            y: [0, -30, 0],
          }}
          transition={{
            rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
            y: { duration: 1, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-full border-2 border-brand-green bg-brand-navy shadow-[0_0_30px_rgba(16,185,129,0.4)]"
        >
          {/* Inner football panel lines */}
          <Activity size={36} className="text-brand-green" />
          <div className="absolute inset-1 rounded-full border border-dashed border-white/25" />
          <div className="absolute top-1/2 left-0 h-0.5 w-full bg-white/10" />
          <div className="absolute top-0 left-1/2 h-full w-0.5 bg-white/10" />
        </motion.div>

        {/* Text transitions */}
        <div className="h-12 overflow-hidden text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="font-display text-2xl font-black tracking-widest text-white md:text-3xl"
            >
              {words[textIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Loading Progress Bar */}
        <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-brand-navy-light">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-brand-green to-brand-orange"
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.5 }}
          className="mt-3 font-mono text-[10px] tracking-wider text-brand-gray"
        >
          HAILSTAN SPORTS ACADEMY • EST. 2018
        </motion.p>
      </div>
    </div>
  );
}
