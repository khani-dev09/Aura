import { Skeleton } from '@components/Loader';

export function HomeSkeleton() {
  return (
    <div className="flex flex-col gap-8 pt-4" aria-busy="true" aria-label="Loading your memories">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-9 w-48" />
          <Skeleton className="h-4 w-36" />
        </div>
        <Skeleton className="w-11 h-11 rounded-full" />
      </div>
      <Skeleton className="w-full rounded-2xl" style={{ height: '52vh', minHeight: 380 }} />
      {[1, 2].map((section) => (
        <div key={section} className="flex flex-col gap-3">
          <Skeleton className="h-5 w-40" />
          <div className="flex gap-3 overflow-hidden">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="shrink-0 rounded-lg" style={{ width: 148, height: 190 }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
