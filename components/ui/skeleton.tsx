export function SkeletonPulse({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-white/5 ${className}`}
    />
  );
}

export function CourseCardSkeleton() {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-[var(--bg-surface)] border border-[var(--border)] p-5 grain">
      <div className="content-above-grain space-y-3">
        <SkeletonPulse className="h-9 w-9 rounded-xl" />
        <SkeletonPulse className="h-4 w-3/4" />
        <SkeletonPulse className="h-3 w-1/2" />
        <SkeletonPulse className="h-1.5 w-full mt-4" />
      </div>
    </article>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </div>
  );
}
