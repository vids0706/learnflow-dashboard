import { ActivityDay } from '@/types';

export function generateActivityData(): ActivityDay[] {
  const days: ActivityDay[] = [];
  const now = new Date();

  for (let i = 364; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const rand = Math.random();
    const count = rand > 0.6
      ? Math.floor(Math.random() * 4) + 1
      : 0;
    days.push({
      date: d.toISOString().split('T')[0],
      count,
    });
  }

  // Ensure recent activity looks convincing
  for (let i = 0; i < 30; i++) {
    if (Math.random() > 0.3) days[364 - i].count = Math.floor(Math.random() * 4) + 1;
  }

  return days;
}
