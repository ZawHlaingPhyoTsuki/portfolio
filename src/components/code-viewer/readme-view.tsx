// oxlint-disable next/no-img-element
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { toGitHubBlobUrl, toRawGitHubUrl } from '@/lib/github/security';

function resolveUrl(
  url: string | undefined,
  owner: string,
  repo: string,
  ref: string,
): string | undefined {
  if (!url) return url;
  if (url.startsWith('#')) return url;
  if (/^(https?:|mailto:)/.test(url)) return url;
  if (url.startsWith('//')) return `https:${url}`;

  const clean = url.replace(/^\.\//, '');
  if (clean.startsWith('/')) {
    return `https://github.com/${owner}/${repo}/blob/${ref}${clean}`;
  }

  return toGitHubBlobUrl(owner, repo, ref, clean);
}

function resolveImageUrl(
  url: string | undefined,
  owner: string,
  repo: string,
  ref: string,
): string | undefined {
  if (!url) return url;
  if (/^(https?:|data:)/.test(url)) return url;
  if (url.startsWith('//')) return `https:${url}`;
  const clean = url.replace(/^\.\//, '').replace(/^\//, '');
  return toRawGitHubUrl(owner, repo, ref, clean);
}

export function ReadmeView({
  content,
  owner,
  repo,
  refName,
}: {
  content: string;
  owner: string;
  repo: string;
  refName: string;
}) {
  return (
    <div className="px-4 py-5">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-8 text-lg font-semibold tracking-tight text-foreground">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 text-base font-semibold tracking-tight text-foreground">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
              {children}
            </ol>
          ),
          li: ({ children }) => <li>{children}</li>,
          a: ({ href, children }) => {
            const resolved = resolveUrl(href, owner, repo, refName);
            const external = resolved?.startsWith('http');
            return (
              <a
                href={resolved}
                className="font-medium text-foreground underline underline-offset-4"
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                {children}
              </a>
            );
          },
          hr: () => <hr className="my-6 border-border" />,
          blockquote: ({ children }) => (
            <blockquote className="mt-4 border-l-2 border-border pl-4 text-sm text-muted-foreground">
              {children}
            </blockquote>
          ),
          code: ({ children }) => (
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 text-sm leading-6">
              {children}
            </pre>
          ),
          img: ({ src, alt }) => {
            const resolved = resolveImageUrl(
              typeof src === 'string' ? src : undefined,
              owner,
              repo,
              refName,
            );
            if (!resolved) return null;
            return (
              <img
                src={resolved}
                alt={alt ?? ''}
                className="mt-4 h-auto max-w-full rounded-md border border-border"
              />
            );
          },
          table: ({ children }) => (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-sm text-muted-foreground">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-border px-3 py-2 text-left font-medium text-foreground">
              {children}
            </th>
          ),
          td: ({ children }) => <td className="border border-border px-3 py-2">{children}</td>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
