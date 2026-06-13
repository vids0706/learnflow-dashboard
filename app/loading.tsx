import { CourseCardSkeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}
    </>
  );
}
