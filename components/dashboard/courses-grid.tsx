import { getCourses, MOCK_COURSES } from '@/lib/data';
import { CourseCard } from './course-card';
import { ErrorTile } from './error-tile';

export async function CoursesGrid() {
  const supabaseConfigured =
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder.supabase.co';

  let courses = MOCK_COURSES;
  let errorMessage: string | null = null;

  if (supabaseConfigured) {
    const { data, error } = await getCourses();
    if (error) {
      errorMessage = error;
    } else if (data && data.length > 0) {
      courses = data;
    }
  }

  if (errorMessage) {
    return <ErrorTile message={errorMessage} />;
  }

  return (
    <>
      {courses.map((course, index) => (
        <CourseCard
          key={course.id}
          course={course}
          index={index}
          delay={0.1 + index * 0.07}
        />
      ))}
    </>
  );
}
