'use client';

import { motion } from 'framer-motion';
import { Flame, Star } from 'lucide-react';
import { BentoCard } from '@/components/ui/motion';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const STREAK_DAYS = [true, true, true, true, true, false, true]; // mock

export function HeroTile({ delay = 0 }: { delay?: number }) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <BentoCard
      delay={delay}
      glowColor="rgba(99,102,241,0.4)"
      className="col-span-1 md:col-span-2 p-6 min-h-[180px]"
    >
      {/* Background gradient mesh */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 10% 20%, rgba(99,102,241,0.2) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 90% 80%, rgba(59,130,246,0.15) 0%, transparent 60%)',
        }}
      />

      <div className="content-above-grain flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-[var(--text-secondary)] text-sm mb-1">{greeting}</p>
          <h1 className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
            Alex Chen
          </h1>
          <p className="text-[var(--text-secondary)] text-sm mt-2">
            You're on a roll — keep the momentum going.
          </p>
        </div>

        {/* Streak widget */}
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 font-semibold text-sm">14 day streak</span>
          </div>
          <div className="flex items-center gap-1.5">
            {WEEK_DAYS.map((day, i) => (
              <div key={day} className="flex flex-col items-center gap-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: delay + 0.05 * i + 0.4, type: 'spring', stiffness: 400, damping: 20 }}
                  className={`
                    w-7 h-7 rounded-lg flex items-center justify-center
                    ${STREAK_DAYS[i]
                      ? 'bg-amber-500/20 border border-amber-500/30'
                      : 'bg-white/3 border border-white/5'}
                  `}
                >
                  {STREAK_DAYS[i] && (
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  )}
                </motion.div>
                <span className="text-[9px] text-[var(--text-muted)]">{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
