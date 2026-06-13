'use client';

import { BentoCard } from '@/components/ui/motion';
import { useState } from 'react';
import { motion } from 'framer-motion';

const PAGE = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 26 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15 } },
};

export function AchievementsView() {
  const achievements = [
    { title: 'First Steps',   desc: 'Completed your first lesson',         icon: '🎯', earned: true,  date: 'Jan 12' },
    { title: 'Week Warrior',  desc: '7-day learning streak',               icon: '🔥', earned: true,  date: 'Feb 3'  },
    { title: 'Deep Diver',    desc: 'Spent 10+ hours on one course',       icon: '🤿', earned: true,  date: 'Feb 18' },
    { title: 'Speed Runner',  desc: 'Finished a course in under a week',   icon: '⚡', earned: false, date: null     },
    { title: 'Century Club',  desc: 'Complete 100 lessons',                icon: '💯', earned: false, date: null     },
    { title: 'Night Owl',     desc: 'Study after midnight 5 times',        icon: '🦉', earned: false, date: null     },
  ];

  return (
    <motion.div key="achievements" variants={PAGE} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">Achievements</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">3 of 6 unlocked</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {achievements.map((a, i) => (
          <BentoCard key={a.title} delay={i * 0.06} className={`p-5 ${!a.earned ? 'opacity-40 grayscale' : ''}`}>
            <div className="content-above-grain flex items-start gap-4">
              <span className="text-3xl">{a.icon}</span>
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{a.title}</p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">{a.desc}</p>
                {a.earned
                  ? <p className="text-xs text-indigo-400 mt-2">Earned {a.date}</p>
                  : <p className="text-xs text-[var(--text-muted)] mt-2">Locked</p>}
              </div>
            </div>
          </BentoCard>
        ))}
      </div>
    </motion.div>
  );
}

export function AnalyticsView() {
  const weekly = [
    { day: 'Mon', hours: 2.5 }, { day: 'Tue', hours: 1.2 }, { day: 'Wed', hours: 3.0 },
    { day: 'Thu', hours: 0.8 }, { day: 'Fri', hours: 2.1 }, { day: 'Sat', hours: 0.5 }, { day: 'Sun', hours: 1.8 },
  ];
  const max = Math.max(...weekly.map(w => w.hours));

  return (
    <motion.div key="analytics" variants={PAGE} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">Analytics</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">Your learning patterns this week</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <BentoCard delay={0.05} className="p-6 col-span-full">
          <div className="content-above-grain space-y-4">
            <p className="text-sm font-medium text-[var(--text-primary)]">Hours per day</p>
            <div className="flex items-end gap-3 h-32">
              {weekly.map((w, i) => (
                <div key={w.day} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(w.hours / max) * 100}%` }}
                    transition={{ delay: i * 0.06 + 0.2, type: 'spring', stiffness: 200, damping: 20 }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-indigo-400 min-h-[4px]"
                  />
                  <span className="text-[10px] text-[var(--text-muted)]">{w.day}</span>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>
        {[
          { label: 'Total this week',  value: '11.9 hrs',   sub: '+18% vs last week'          },
          { label: 'Avg session',      value: '47 min',     sub: 'Ideal range: 30–60 min'     },
          { label: 'Best day',         value: 'Wednesday',  sub: '3.0 hrs studied'            },
          { label: 'Completion rate',  value: '84%',        sub: 'Lessons finished on time'   },
        ].map((s, i) => (
          <BentoCard key={s.label} delay={0.1 + i * 0.07} className="p-5">
            <div className="content-above-grain">
              <p className="text-xs text-[var(--text-muted)]">{s.label}</p>
              <p className="text-2xl font-semibold text-[var(--text-primary)] mt-1">{s.value}</p>
              <p className="text-xs text-indigo-400 mt-1">{s.sub}</p>
            </div>
          </BentoCard>
        ))}
      </div>
    </motion.div>
  );
}

export function NotificationsView() {
  const notes = [
    { title: 'New lesson available',  desc: 'Advanced React Patterns — Chapter 8 is live',         time: '2m ago', dot: 'bg-indigo-400', unread: true  },
    { title: 'Streak reminder',       desc: "Don't forget to study today to keep your 14-day streak!", time: '1h ago', dot: 'bg-amber-400',  unread: true  },
    { title: 'Achievement unlocked',  desc: 'You earned the "Deep Diver" badge 🤿',                 time: '2d ago', dot: 'bg-emerald-400', unread: false },
    { title: 'Course updated',        desc: 'TypeScript Mastery has 3 new exercises added',         time: '3d ago', dot: 'bg-blue-400',    unread: false },
    { title: 'Weekly summary ready',  desc: 'Check how you did compared to last week',              time: '1w ago', dot: 'bg-purple-400',  unread: false },
  ];

  return (
    <motion.div key="notifications" variants={PAGE} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">Notifications</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">2 unread</p>
        </div>
        <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer">
          Mark all read
        </button>
      </div>
      <div className="space-y-2">
        {notes.map((n, i) => (
          <motion.div
            key={n.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 26 }}
            className={`flex items-start gap-4 p-4 rounded-2xl border transition-colors ${
              n.unread
                ? 'bg-indigo-500/5 border-indigo-500/15'
                : 'bg-[var(--bg-surface)] border-[var(--border)]'
            }`}
          >
            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.dot} ${n.unread ? '' : 'opacity-30'}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)]">{n.title}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">{n.desc}</p>
            </div>
            <span className="text-xs text-[var(--text-muted)] flex-shrink-0">{n.time}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function SettingsView() {
  return (
    <motion.div key="settings" variants={PAGE} initial="initial" animate="animate" exit="exit" className="space-y-6 max-w-2xl">
      <div>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">Settings</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">Manage your account and preferences</p>
      </div>

      {/* Profile */}
      <BentoCard delay={0.05} className="p-6">
        <div className="content-above-grain space-y-4">
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest font-medium">Profile</p>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20">
              AC
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--text-primary)]">Alex Chen</p>
              <p className="text-xs text-[var(--text-secondary)]">alex.chen@example.com</p>
            </div>
            <button className="ml-auto px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs hover:bg-indigo-500/20 transition-colors cursor-pointer">
              Edit profile
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Full name', value: 'Alex Chen' },
              { label: 'Username',  value: '@alexchen' },
              { label: 'Email',     value: 'alex.chen@example.com' },
              { label: 'Timezone',  value: 'Asia/Kolkata' },
            ].map(({ label, value }) => (
              <div key={label} className="space-y-1.5">
                <label className="text-xs text-[var(--text-muted)]">{label}</label>
                <div className="px-3 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border)] text-sm text-[var(--text-secondary)]">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </BentoCard>

      {/* Preferences */}
      <BentoCard delay={0.1} className="p-6">
        <div className="content-above-grain space-y-4">
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest font-medium">Preferences</p>
          {[
            { label: 'Daily streak reminders', sub: 'Get notified before your streak resets',      on: true  },
            { label: 'Weekly digest',          sub: 'Summary of your progress every Sunday',       on: true  },
            { label: 'New course alerts',      sub: 'Notify when new courses are available',       on: false },
            { label: 'Reduce motion',          sub: 'Minimize animations throughout the app',      on: false },
          ].map((pref, i) => (
            <ToggleRow key={pref.label} {...pref} delay={i * 0.05} />
          ))}
        </div>
      </BentoCard>

      {/* Account */}
      <BentoCard delay={0.15} className="p-6" glowColor="rgba(244,63,94,0.2)">
        <div className="content-above-grain space-y-3">
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest font-medium">Account</p>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border)] text-[var(--text-secondary)] text-sm hover:border-white/15 transition-colors cursor-pointer">
              Export data
            </button>
            <button className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm hover:bg-rose-500/15 transition-colors cursor-pointer">
              Delete account
            </button>
          </div>
        </div>
      </BentoCard>
    </motion.div>
  );
}

function ToggleRow({ label, sub, on, delay }: { label: string; sub: string; on: boolean; delay?: number }) {
  const [enabled, setEnabled] = useState(on);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex items-center justify-between gap-4"
    >
      <div>
        <p className="text-sm text-[var(--text-primary)]">{label}</p>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">{sub}</p>
      </div>
      <button
        onClick={() => setEnabled(!enabled)}
        className="relative flex-shrink-0 rounded-full transition-colors duration-200 cursor-pointer"
        style={{ width: 40, height: 22, background: enabled ? '#6366f1' : 'rgba(255,255,255,0.1)' }}
      >
        <motion.div
          animate={{ x: enabled ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-[3px] w-4 h-4 rounded-full bg-white shadow-sm"
        />
      </button>
    </motion.div>
  );
}
