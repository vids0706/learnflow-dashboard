import { createSupabaseServerClient } from './supabase';
import { Course } from '@/types';

export async function getCourses(): Promise<{ data: Course[] | null; error: string | null }> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Supabase error:', error.message);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return { data: null, error: message };
  }
}

// Fallback mock data when Supabase isn't configured
export const MOCK_COURSES: Course[] = [
  { id: '1', title: 'Advanced React Patterns', progress: 75, icon_name: 'Layers', created_at: new Date().toISOString() },
  { id: '2', title: 'TypeScript Mastery', progress: 48, icon_name: 'Code2', created_at: new Date().toISOString() },
  { id: '3', title: 'System Design', progress: 92, icon_name: 'Network', created_at: new Date().toISOString() },
  { id: '4', title: 'Framer Motion Deep Dive', progress: 30, icon_name: 'Zap', created_at: new Date().toISOString() },
];
