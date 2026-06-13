'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface FadeUpProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeUp({ children, delay = 0, className = '', ...props }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 28,
        delay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface BentoCardProps extends HTMLMotionProps<'article'> {
  children: ReactNode;
  className?: string;
  delay?: number;
  glowColor?: string;
}

export function BentoCard({
  children,
  className = '',
  delay = 0,
  glowColor = 'rgba(99,102,241,0.35)',
  ...props
}: BentoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 280,
        damping: 26,
        delay,
      }}
      whileHover={{
        scale: 1.015,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      style={{ '--glow': glowColor } as React.CSSProperties}
      className={`
        relative overflow-hidden rounded-2xl
        bg-[var(--bg-surface)] border border-[var(--border)]
        transition-[border-color,box-shadow] duration-300
        hover:border-[var(--border-glow)] hover:shadow-[0_0_24px_var(--glow)]
        grain
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.article>
  );
}
