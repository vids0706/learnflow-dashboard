'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  className?: string;
  delay?: number;
}

export function ProgressBar({
  value,
  color = 'var(--accent-purple)',
  className = '',
  delay = 0,
}: ProgressBarProps) {
  return (
    <div
      className={`relative h-1.5 w-full rounded-full overflow-hidden bg-white/5 ${className}`}
    >
      <motion.div
        initial={{ width: '0%' }}
        animate={{ width: `${value}%` }}
        transition={{
          type: 'spring',
          stiffness: 60,
          damping: 18,
          delay: delay + 0.3,
        }}
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: color }}
      />
    </div>
  );
}
