'use client';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Menu01Icon } from '@hugeicons/core-free-icons';
import type { GitTreeEntry } from '@/lib/github/types';
import { Button } from '@/components/ui/button';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { FileTree } from './file-tree';

export function CodeViewerShell({
  slug,
  entries,
  currentPath,
  truncated,
  children,
}: {
  slug: string;
  entries: GitTreeEntry[];
  currentPath?: string;
  truncated: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const tree = <FileTree entries={entries} slug={slug} currentPath={currentPath} />;
  const mobileTree = (
    <FileTree
      entries={entries}
      slug={slug}
      currentPath={currentPath}
      onNavigate={() => setOpen(false)}
    />
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3 md:hidden">
        <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
          <HugeiconsIcon icon={Menu01Icon} data-icon="inline-start" />
          <span>Files</span>
        </Button>
        <p className="text-xs text-muted-foreground">Read-only mirror of the public GitHub repo</p>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        {/* oxlint-disable-next-line shadcn/no-arbitrary-values */}
        <SheetContent side="left" className="w-[85vw] max-w-sm p-0">
          <SheetHeader className="border-b border-border pr-12">
            <SheetTitle>Files</SheetTitle>
          </SheetHeader>
          <ScrollArea className="min-h-0 flex-1">
            <div className="p-2">{mobileTree}</div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      <div className="hidden md:block">
        <div className="overflow-hidden rounded-lg border border-border">
          {/* oxlint-disable-next-line shadcn/no-arbitrary-values */}
          <ResizablePanelGroup orientation="horizontal" className="h-[75vh] min-h-140">
            <ResizablePanel defaultSize={28} minSize={18} maxSize={45} collapsible>
              <div className="flex h-full flex-col border-r border-border">
                <div className="border-b border-border px-3 py-2">
                  <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
                    Files
                  </p>
                </div>
                <ScrollArea className="min-h-0 flex-1">
                  <div className="p-1">{tree}</div>
                </ScrollArea>
                {truncated ? (
                  <div className="border-t border-border px-3 py-2 text-2xs text-muted-foreground">
                    File list was truncated by GitHub.
                  </div>
                ) : null}
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={72} minSize={40}>
              <div className="flex h-full min-w-0 flex-col overflow-auto">{children}</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border md:hidden">
        {/* oxlint-disable-next-line shadcn/no-arbitrary-values */}
        <div className="flex min-h-[60vh] min-w-0 flex-col overflow-auto">{children}</div>
      </div>

      {truncated ? (
        <p className="text-xs text-muted-foreground md:hidden">
          File list was truncated by GitHub.
        </p>
      ) : null}
    </div>
  );
}
