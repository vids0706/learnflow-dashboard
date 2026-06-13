import { AlertCircle } from 'lucide-react';

export function ErrorTile({ message }: { message: string }) {
  return (
    <article className="col-span-full rounded-2xl bg-rose-500/5 border border-rose-500/20 p-6 flex items-center gap-4">
      <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
      <div>
        <p className="text-sm font-medium text-rose-300">Failed to load courses</p>
        <p className="text-xs text-rose-400/70 mt-0.5">{message}</p>
      </div>
    </article>
  );
}
