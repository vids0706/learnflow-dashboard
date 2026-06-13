import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LearnFlow — Student Dashboard',
  description: 'A futuristic learning dashboard built with Next.js, Supabase, and Framer Motion.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
