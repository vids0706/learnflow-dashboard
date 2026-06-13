'use client';

import { BentoCard } from '@/components/ui/motion';
import { ActivityDay } from '@/types';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

interface ActivityTileProps {
  data: ActivityDay[];
  delay?: number;
}

const INTENSITY_CLASSES = [
  'bg-white/5',
  'bg-indigo-500/20',
  'bg-indigo-500/40',
  'bg-indigo-500/65',
  'bg-indigo-500/90',
];

export function ActivityTile({ data, delay = 0 }: ActivityTileProps) {
  // Take last 52 weeks = 364 days, group into weeks of 7
  const weeks: ActivityDay[][] = [];
  const recentDays = data.slice(-364);
  for (let i = 0; i < recentDays.length; i += 7) {
    weeks.push(recentDays.slice(i, i + 7));
  }

  const totalContributions = data.filter((d) => d.count > 0).length;

  return (
    <BentoCard
      delay={delay}
      glowColor="rgba(99,102,241,0.3)"
      className="col-span-1 md:col-span-2 p-5"
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 80% at 100% 50%, rgba(99,102,241,0.2) 0%, transparent 70%)',
        }}
      />

      <div className="content-above-grain space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-medium text-[var(--text-primary)]">Learning Activity</h2>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            {totalContributions} active days this year
          </span>
        </div>

        {/* Contribution Graph */}
        <div className="overflow-x-auto">
          <div className="flex gap-[3px] min-w-0">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((day, di) => (
                  <motion.div
                    key={day.date}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: delay + wi * 0.005 + di * 0.002,
                      type: 'spring',
                      stiffness: 500,
                      damping: 25,
                    }}
                    title={`${day.date}: ${day.count} sessions`}
                    className={`
                      w-2.5 h-2.5 rounded-[2px] cursor-pointer
                      hover:ring-1 hover:ring-indigo-400/50 transition-shadow duration-100
                      ${INTENSITY_CLASSES[Math.min(day.count, 4)]}
                    `}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[var(--text-muted)]">Less</span>
          {INTENSITY_CLASSES.map((cls, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${cls}`} />
          ))}
          <span className="text-[10px] text-[var(--text-muted)]">More</span>
        </div>
      </div>
    </BentoCard>
  );
}
