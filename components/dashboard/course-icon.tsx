import {
  Layers,
  Code2,
  Network,
  Zap,
  BookOpen,
  Cpu,
  Globe,
  Database,
  Lock,
  Palette,
  BarChart3,
  Box,
  Compass,
  Terminal,
  Puzzle,
} from 'lucide-react';
import { ComponentType } from 'react';

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  Layers,
  Code2,
  Network,
  Zap,
  BookOpen,
  Cpu,
  Globe,
  Database,
  Lock,
  Palette,
  BarChart3,
  Box,
  Compass,
  Terminal,
  Puzzle,
};

const ICON_COLORS = [
  { bg: 'bg-indigo-500/15 border-indigo-500/25', text: 'text-indigo-400' },
  { bg: 'bg-blue-500/15 border-blue-500/25', text: 'text-blue-400' },
  { bg: 'bg-cyan-500/15 border-cyan-500/25', text: 'text-cyan-400' },
  { bg: 'bg-emerald-500/15 border-emerald-500/25', text: 'text-emerald-400' },
  { bg: 'bg-rose-500/15 border-rose-500/25', text: 'text-rose-400' },
  { bg: 'bg-amber-500/15 border-amber-500/25', text: 'text-amber-400' },
  { bg: 'bg-violet-500/15 border-violet-500/25', text: 'text-violet-400' },
];

interface CourseIconProps {
  iconName: string;
  index?: number;
  className?: string;
}

export function CourseIcon({ iconName, index = 0, className = '' }: CourseIconProps) {
  const Icon = ICON_MAP[iconName] ?? BookOpen;
  const color = ICON_COLORS[index % ICON_COLORS.length];

  return (
    <div
      className={`
        w-10 h-10 rounded-xl flex items-center justify-center border
        ${color.bg} ${className}
      `}
    >
      <Icon className={`w-5 h-5 ${color.text}`} />
    </div>
  );
}

export const PROGRESS_COLORS = [
  'linear-gradient(90deg, #6366f1, #818cf8)',
  'linear-gradient(90deg, #3b82f6, #60a5fa)',
  'linear-gradient(90deg, #06b6d4, #67e8f9)',
  'linear-gradient(90deg, #10b981, #34d399)',
  'linear-gradient(90deg, #f59e0b, #fcd34d)',
  'linear-gradient(90deg, #f43f5e, #fb7185)',
  'linear-gradient(90deg, #8b5cf6, #a78bfa)',
];
