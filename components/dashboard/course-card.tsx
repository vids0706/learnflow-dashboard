'use client';

import { Course } from '@/types';
import { BentoCard } from '@/components/ui/motion';
import { ProgressBar } from '@/components/ui/progress-bar';
import { CourseIcon, PROGRESS_COLORS } from './course-icon';
import { ChevronRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  index: number;
  delay?: number;
}

export function CourseCard({ course, index, delay = 0 }: CourseCardProps) {
  const progressColor = PROGRESS_COLORS[index % PROGRESS_COLORS.length];

  const glowColors = [
    'rgba(99,102,241,0.35)',
    'rgba(59,130,246,0.35)',
    'rgba(6,182,212,0.35)',
    'rgba(16,185,129,0.35)',
    'rgba(245,158,11,0.35)',
    'rgba(244,63,94,0.35)',
    'rgba(139,92,246,0.35)',
  ];

  return (
    <BentoCard
      delay={delay}
      glowColor={glowColors[index % glowColors.length]}
      className="p-5 flex flex-col gap-4 group cursor-pointer"
    >
      {/* Subtle gradient mesh per card */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 70% at 90% 10%, ${glowColors[index % glowColors.length].replace('0.35', '0.3')} 0%, transparent 70%)`,
        }}
      />

      <div className="content-above-grain flex flex-col gap-3 h-full">
        <div className="flex items-start justify-between">
          <CourseIcon iconName={course.icon_name} index={index} />
          <ChevronRight className="w-4 h-4 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-x-1 group-hover:translate-x-0 transition-transform" />
        </div>

        <div className="flex-1">
          <h3 className="text-sm font-medium text-[var(--text-primary)] leading-snug line-clamp-2">
            {course.title}
          </h3>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Progress</span>
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {course.progress}%
            </span>
          </div>
          <ProgressBar
            value={course.progress}
            color={progressColor}
            delay={delay}
          />
        </div>
      </div>
    </BentoCard>
  );
}
