'use client';

import { Bell, Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface TopBarProps {
  delay?: number;
  title?: string;
}

export function TopBar({ delay = 0, title = 'Dashboard' }: TopBarProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28, delay }}
      className="flex items-center justify-between gap-4 mb-6"
    >
      <div className="flex flex-col">
        <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest font-medium">Student Portal</p>
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h2>
      </div>

      <div className="flex items-center gap-2">
        <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:border-white/10 transition-colors duration-150 cursor-pointer text-sm">
          <Search className="w-3.5 h-3.5" />
          <span className="text-xs">Search...</span>
          <kbd className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded border border-white/10 ml-4">⌘K</kbd>
        </button>
        <button className="relative w-9 h-9 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:border-white/10 transition-colors duration-150 cursor-pointer">
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-400 rounded-full" />
        </button>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-semibold text-sm cursor-pointer shadow-md shadow-indigo-500/20">
          AC
        </div>
      </div>
    </motion.header>
  );
}
