'use client';

import { useNav } from './nav-context';
import { HeroTile } from './hero-tile';
import { ActivityTile } from './activity-tile';
import { StatsTile } from './stats-tile';
import { TopBar } from './top-bar';
import {
  AchievementsView, AnalyticsView, NotificationsView, SettingsView,
} from './page-views';
import { ActivityDay } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ReactNode } from 'react';

interface MainContentProps {
  activityData: ActivityDay[];
  coursesGrid: ReactNode;
  coursesGridFull: ReactNode;
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 26 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

const PAGE_LABELS: Record<string, string> = {
  dashboard:     'Dashboard',
  courses:       'My Courses',
  achievements:  'Achievements',
  analytics:     'Analytics',
  notifications: 'Notifications',
  settings:      'Settings',
};

export function MainContent({ activityData, coursesGrid, coursesGridFull }: MainContentProps) {
  const { active } = useNav();

  function renderPage() {
    switch (active) {
      case 'dashboard':
        return (
          <motion.section
            key="dashboard"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 auto-rows-auto"
          >
            <HeroTile delay={0.05} />
            <StatsTile delay={0.12} />
            {coursesGrid}
            <ActivityTile data={activityData} delay={0.4} />
          </motion.section>
        );

      case 'courses':
        return (
          <motion.div
            key="courses"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-6"
          >
            <div>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">My Courses</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-0.5">Track your active learning paths</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {coursesGridFull}
            </div>
          </motion.div>
        );

      case 'achievements':
        return <AchievementsView key="achievements" />;

      case 'analytics':
        return <AnalyticsView key="analytics" />;

      case 'notifications':
        return <NotificationsView key="notifications" />;

      case 'settings':
        return <SettingsView key="settings" />;

      default:
        return null;
    }
  }

  return (
    <main className="flex-1 overflow-y-auto pb-24 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <TopBar delay={0} title={PAGE_LABELS[active] ?? 'Dashboard'} />
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </div>
    </main>
  );
}
