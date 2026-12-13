import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Skeleton className="mb-6 h-4 w-64" />
      <Skeleton className="mb-2 h-8 w-72" />
      <Skeleton className="mb-8 h-4 w-96 max-w-full" />
      <div className="overflow-hidden rounded-lg border border-border">
        {/* oxlint-disable shadcn/no-arbitrary-values */}
        <div className="grid min-h-[70vh] md:grid-cols-[280px_minmax(0,1fr)]">
          <div className="hidden border-r border-border p-4 md:block">
            <Skeleton className="mb-3 h-3 w-16" />
            <div className="space-y-2">
              {Array.from({ length: 10 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full" />
              ))}
            </div>
          </div>
          <div className="p-4">
            <Skeleton className="mb-4 h-4 w-48" />
            <div className="space-y-2">
              {Array.from({ length: 14 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full" />
              ))}
            </div>
          </div>
        </div>
        {/* oxlint-enable shadcn/no-arbitrary-values */}
      </div>
    </main>
  );
}
