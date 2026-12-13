import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { CopyButton } from './copy-button';

function formatBytes(size: number): string {
  if (size < 1024) return `${size} B`;
  return `${(size / 1024).toFixed(1)} KB`;
}

export function CodePaneHeader({
  slug,
  filePath,
  size,
  lineCount,
  githubUrl,
  content,
}: {
  slug: string;
  filePath: string;
  size: number;
  lineCount: number;
  githubUrl: string;
  content: string;
}) {
  const parts = filePath.split('/');

  return (
    <div className="border-b border-border px-4 py-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1 font-mono text-2xs text-muted-foreground">
            <Link
              href={`/projects/${slug}/code`}
              className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              root
            </Link>
            {parts.map((part, index) => {
              const path = parts.slice(0, index + 1).join('/');
              const isLast = index === parts.length - 1;
              return (
                <span key={path} className="flex items-center gap-1">
                  <span>/</span>
                  {isLast ? (
                    <span className="text-foreground">{part}</span>
                  ) : (
                    <Link
                      href={`/projects/${slug}/code/${path}`}
                      className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {part}
                    </Link>
                  )}
                </span>
              );
            })}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span>{formatBytes(size)}</span>
            <span>{lineCount} lines</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <CopyButton value={content} />
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-sm px-2 py-1.5 text-xs text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <span>Open on GitHub</span>
            <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function CodeBlock({ html, content }: { html: string; content: string }) {
  if (html) {
    return (
      <div
        className="overflow-x-auto p-4 text-sm leading-6 [&_pre]:!bg-transparent [&_pre]:!p-0 [&_code]:!bg-transparent"
        // shiki output is generated from repository source on the server
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <pre className="overflow-x-auto p-4 text-sm leading-6 text-foreground">
      <code>{content}</code>
    </pre>
  );
}
