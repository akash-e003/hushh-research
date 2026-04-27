import { motion } from 'motion/react';
import { User } from 'firebase/auth';
import { audio } from '../lib/audioManager';

interface SplashProps {
  onStart: () => void;
  user: User | null;
}

export default function Splash({ onStart, user }: SplashProps) {
  const handleStart = () => {
    audio.playTap();
    onStart();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="h-full flex flex-col items-center justify-between p-8"
      style={{ backgroundColor: 'var(--color-bg-screen)' }}
    >
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative mb-10"
        >
          <div className="apple-glass w-28 h-28 rounded-3xl flex flex-col items-center justify-center">
            <span className="text-[34px] font-semibold tracking-[-0.05em]" style={{ color: 'var(--color-cta-primary)' }}>ipl</span>
          </div>
        </motion.div>

        <motion.h1
          className="cred-heading-hero mb-3"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          hushh IPL arena
        </motion.h1>

        <motion.p
          className="cred-subheading max-w-sm mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          One-over ranked cricket, rewards, and live stats in a clean match view.
        </motion.p>
      </div>

      <div className="w-full max-w-md pb-6 flex flex-col gap-4 items-center">
        <motion.button
          onClick={handleStart}
          className="cred-cta-primary"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {user ? "Continue" : "Sign in with Google"}
        </motion.button>

        <div className="cred-label">
          Rewards close daily at 11:59 PM IST
        </div>
      </div>
    </motion.div>
  );
}
