import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, SourceCodeIcon } from '@hugeicons/core-free-icons';
import { pageMeta } from '@/lib/seo';
import { getRepoFileContent, getRepoTree, getViewerProject } from '@/lib/github/client';
import { normalizeRepoPath, toGitHubBlobUrl } from '@/lib/github/security';
import { highlightCode } from '@/lib/github/highlight';
import { CodeViewerShell } from '@/components/code-viewer/code-viewer-shell';
import { CodeBlock, CodePaneHeader } from '@/components/code-viewer/code-pane';
import { ReadmeView } from '@/components/code-viewer/readme-view';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

type Props = {
  params: Promise<{ slug: string; path?: string[] }>;
};

function getProjectOrNull(slug: string) {
  return getViewerProject(slug) ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, path } = await params;
  const project = getProjectOrNull(slug);
  if (!project) {
    return pageMeta('Project not found | Zaw Hlaing Phyo', 'Project not found.', '/projects');
  }

  const filePath = normalizeRepoPath(path);
  const title = `${project.title} code | Zaw Hlaing Phyo`;
  const description = `Browse the ${project.title} source code.`;
  const url = filePath
    ? `/projects/${project.slug}/code/${filePath}`
    : `/projects/${project.slug}/code`;

  return {
    ...pageMeta(title, description, url),
    robots: filePath ? { index: false, follow: false } : { index: true, follow: true },
  };
}

function ErrorState({
  title,
  message,
  githubUrl,
}: {
  title: string;
  message: string;
  githubUrl: string;
}) {
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <div className="max-w-md rounded-lg border border-border bg-muted/30 p-5 text-center">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{message}</p>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-foreground underline underline-offset-4"
        >
          <span>Open on GitHub</span>
          <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

export default async function ProjectCodePage({ params }: Props) {
  const { slug, path } = await params;
  const project = getProjectOrNull(slug);
  if (!project || !project.repo) {
    notFound();
  }

  const repo = project.repo;
  const requestedPath = normalizeRepoPath(path);
  if (requestedPath === null) {
    notFound();
  }

  const treeResult = await getRepoTree(project);
  if (!treeResult) {
    const repoUrl = `https://github.com/${repo.owner}/${repo.name}`;
    return (
      <main className="mx-auto w-full  px-4 py-10 sm:px-6 sm:py-14">
        <BreadcrumbNav slug={project.slug} title={project.title} filePath={requestedPath} />
        <Header title={project.title} slug={project.slug} repoUrl={repoUrl} />
        <div className="overflow-hidden rounded-lg border border-border">
          <ErrorState
            title="Could not load repository files"
            message="GitHub did not respond with the file tree. You can still open the repository on GitHub."
            githubUrl={repoUrl}
          />
        </div>
      </main>
    );
  }

  const { entries, truncated, ref } = treeResult;
  const repoUrl = `https://github.com/${repo.owner}/${repo.name}/tree/${ref}`;
  const filePath = requestedPath;

  let contentNode: React.ReactNode;

  if (!filePath) {
    const readmeEntry = entries.find(
      (entry) => entry.type === 'blob' && /^readme\.md$/i.test(entry.path.split('/').pop() ?? ''),
    );

    if (readmeEntry) {
      const readme = await getRepoFileContent(project, ref, readmeEntry.path, entries);
      if (readme.kind === 'text') {
        contentNode = (
          <>
            <div className="border-b border-border px-4 py-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
                    README
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{readmeEntry.path}</p>
                </div>
                <a
                  href={toGitHubBlobUrl(repo.owner, repo.name, ref, readmeEntry.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm text-xs text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <span>Open on GitHub</span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" />
                </a>
              </div>
            </div>
            <ReadmeView
              content={readme.content}
              owner={repo.owner}
              repo={repo.name}
              refName={ref}
            />
          </>
        );
      } else {
        contentNode = (
          <ErrorState
            title="README could not be loaded"
            message="The README exists, but it could not be loaded right now."
            githubUrl={repoUrl}
          />
        );
      }
    } else {
      contentNode = (
        <div className="flex flex-1 items-center justify-center p-6">
          <div className="max-w-md text-center">
            <h2 className="text-sm font-semibold text-foreground">Select a file</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              This repository does not have a README at the root. Pick a file from the tree to view
              it.
            </p>
          </div>
        </div>
      );
    }
  } else {
    const dirEntry = entries.find((entry) => entry.type === 'tree' && entry.path === filePath);
    if (dirEntry) {
      const children = entries
        .filter((entry) => {
          if (!entry.path.startsWith(`${filePath}/`)) return false;
          const rest = entry.path.slice(filePath.length + 1);
          return !rest.includes('/');
        })
        .sort((a, b) => {
          if (a.type !== b.type) return a.type === 'tree' ? -1 : 1;
          return a.path.localeCompare(b.path);
        });

      contentNode = (
        <div className="p-4">
          <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
            Folder
          </p>
          <h2 className="mt-2 text-sm font-semibold text-foreground">{filePath}</h2>
          <ul className="mt-4 space-y-1">
            {children.map((entry) => (
              <li key={entry.path}>
                <Link
                  href={`/projects/${slug}/code/${entry.path}`}
                  className="inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground hover:text-foreground"
                >
                  <span>{entry.type === 'tree' ? 'Folder' : 'File'}</span>
                  <span className="text-foreground">{entry.path.split('/').pop()}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      );
    } else {
      const file = await getRepoFileContent(project, ref, filePath, entries);
      const githubUrl = toGitHubBlobUrl(repo.owner, repo.name, ref, filePath);

      if (file.kind === 'not-found') {
        notFound();
      } else if (file.kind === 'blocked') {
        contentNode = (
          <ErrorState title="File not available" message={file.reason} githubUrl={repoUrl} />
        );
      } else if (file.kind === 'too-large') {
        contentNode = (
          <ErrorState
            title="Too large to preview"
            message="This file is too large to preview here."
            githubUrl={githubUrl}
          />
        );
      } else if (file.kind === 'binary') {
        contentNode = (
          <ErrorState
            title="Binary file"
            message="This file cannot be displayed as text."
            githubUrl={githubUrl}
          />
        );
      } else if (file.kind === 'image') {
        contentNode = (
          <>
            <CodePaneHeader
              slug={slug}
              filePath={file.path}
              size={file.size}
              lineCount={0}
              githubUrl={githubUrl}
              content={file.url}
            />
            <div className="p-4">
              {/* oxlint-disable-next-line next/no-img-element */}
              <img
                src={file.url}
                alt={file.path}
                className="h-auto max-w-full rounded-md border border-border"
              />
            </div>
          </>
        );
      } else if (file.kind === 'error') {
        contentNode = (
          <ErrorState title="Could not load file" message={file.message} githubUrl={githubUrl} />
        );
      } else {
        const html = await highlightCode(file.path, file.content);
        const lineCount = file.content.split('\n').length;
        contentNode = (
          <>
            <CodePaneHeader
              slug={slug}
              filePath={file.path}
              size={file.size}
              lineCount={lineCount}
              githubUrl={githubUrl}
              content={file.content}
            />
            <CodeBlock html={html} content={file.content} />
          </>
        );
      }
    }
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <BreadcrumbNav slug={project.slug} title={project.title} filePath={filePath} />
      <Header title={project.title} slug={project.slug} repoUrl={repoUrl} />

      <CodeViewerShell
        slug={project.slug}
        entries={entries}
        currentPath={filePath || undefined}
        truncated={truncated}
      >
        {contentNode}
      </CodeViewerShell>
    </main>
  );
}

function BreadcrumbNav({
  slug,
  title,
  filePath,
}: {
  slug: string;
  title: string;
  filePath: string;
}) {
  const parts = filePath ? filePath.split('/') : [];

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/projects" />}>Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href={`/projects/${slug}`}>{title}</Link>}></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          {parts.length === 0 ? (
            <BreadcrumbPage>Code</BreadcrumbPage>
          ) : (
            <BreadcrumbLink render={<Link href={`/projects/${slug}/code`} />}>Code</BreadcrumbLink>
          )}
        </BreadcrumbItem>
        {parts.map((part, index) => {
          const path = parts.slice(0, index + 1).join('/');
          const isLast = index === parts.length - 1;
          return (
            <span key={path} className="contents">
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{part}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={`/projects/${slug}/code/${path}`} />}>
                    {part}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </span>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function Header({ title, slug, repoUrl }: { title: string; slug: string; repoUrl: string }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
          Code viewer
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Read-only mirror of the public GitHub repo.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Link
          href={`/projects/${slug}`}
          className="rounded-sm text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Project details
        </Link>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
        >
          <HugeiconsIcon icon={SourceCodeIcon} className="size-4" />
          <span>Repository</span>
        </a>
      </div>
    </div>
  );
}
