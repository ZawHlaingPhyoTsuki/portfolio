'use client';

import { Button } from '@/components/ui/button';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-lg border border-border bg-muted/30 p-6">
        <h1 className="text-lg font-semibold text-foreground">Could not load this code view</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Something went wrong while loading files from GitHub.
        </p>
        <Button type="button" variant="outline" className="mt-4" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  );
}
