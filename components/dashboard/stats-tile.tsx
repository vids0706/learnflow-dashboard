'use client';

import { BentoCard } from '@/components/ui/motion';
import { motion } from 'framer-motion';
import { Clock, Target, TrendingUp } from 'lucide-react';

const STATS = [
  { label: 'Hours this week', value: '12.4', icon: Clock, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  { label: 'Goals completed', value: '8/10', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  { label: 'XP earned', value: '+2,340', icon: TrendingUp, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
];

export function StatsTile({ delay = 0 }: { delay?: number }) {
  return (
    <BentoCard delay={delay} className="p-5" glowColor="rgba(6,182,212,0.3)">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(6,182,212,0.2) 0%, transparent 70%)',
        }}
      />
      <div className="content-above-grain space-y-4">
        <h2 className="text-sm font-medium text-[var(--text-primary)]">This Week</h2>
        <div className="space-y-3">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + i * 0.08 + 0.2, type: 'spring', stiffness: 300, damping: 25 }}
                className="flex items-center gap-3"
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${stat.bg} flex-shrink-0`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[var(--text-muted)] truncate">{stat.label}</p>
                </div>
                <span className={`text-sm font-semibold ${stat.color} flex-shrink-0`}>{stat.value}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </BentoCard>
  );
}
