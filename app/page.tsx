import { Suspense } from 'react';
import { Sidebar, MobileNav } from '@/components/dashboard/sidebar';
import { NavProvider } from '@/components/dashboard/nav-context';
import { MainContent } from '@/components/dashboard/main-content';
import { CoursesGrid } from '@/components/dashboard/courses-grid';
import { CourseCardSkeleton } from '@/components/ui/skeleton';
import { generateActivityData } from '@/lib/activity';

function CourseSkeleton() {
  return (
    <>
      <CourseCardSkeleton key={0} />
      <CourseCardSkeleton key={1} />
      <CourseCardSkeleton key={2} />
      <CourseCardSkeleton key={3} />
    </>
  );
}

export default function DashboardPage() {
  const activityData = generateActivityData();

  const coursesGrid = (
    <Suspense fallback={<CourseSkeleton />}>
      <CoursesGrid />
    </Suspense>
  );

  const coursesGridFull = (
    <Suspense fallback={<CourseSkeleton />}>
      <CoursesGrid />
    </Suspense>
  );

  return (
    <NavProvider>
      <div className="flex h-screen overflow-hidden bg-[var(--bg-base)]">
        <Sidebar />
        <MainContent
          activityData={activityData}
          coursesGrid={coursesGrid}
          coursesGridFull={coursesGridFull}
        />
        <MobileNav />
      </div>
    </NavProvider>
  );
}
