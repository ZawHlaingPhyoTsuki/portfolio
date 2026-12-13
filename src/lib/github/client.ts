import { visibleProjects } from '@/data';
import type { Project } from '@/types';
import type { FileContentResult, GitTreeEntry, RepoTreeResult } from './types';
import {
  isBinaryPath,
  isBlockedPath,
  isImagePath,
  isTooLarge,
  MAX_FILE_BYTES,
  toRawGitHubUrl,
} from './security';

type GitHubTreeResponse = {
  tree?: Array<{ path?: string; type?: string; size?: number }>;
  truncated?: boolean;
};

type GitHubRepoResponse = {
  default_branch?: string;
};

type GitHubContentsResponse = {
  content?: string;
  encoding?: string;
  size?: number;
};

function getHeaders() {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-code-viewer',
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

function revalidate() {
  return { next: { revalidate: 3600 } } as const;
}

export function getViewerProject(slug: string): Project | undefined {
  return visibleProjects.find(
    (project) => project.slug === slug && project.codeViewer && project.repo,
  );
}

async function fetchGitHubJson<T>(url: string): Promise<{ data: T | null; status: number }> {
  try {
    const response = await fetch(url, { ...revalidate(), headers: getHeaders() });
    if (!response.ok) {
      return { data: null, status: response.status };
    }
    return { data: (await response.json()) as T, status: response.status };
  } catch {
    return { data: null, status: 0 };
  }
}

async function getDefaultBranch(owner: string, repo: string): Promise<string | null> {
  const { data } = await fetchGitHubJson<GitHubRepoResponse>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
  );
  return data?.default_branch ?? null;
}

export async function getRepoTree(project: Project): Promise<RepoTreeResult | null> {
  const repo = project.repo;
  if (!repo) return null;

  const owner = repo.owner;
  const name = repo.name;
  const requestedRef = repo.branch ?? 'HEAD';

  let ref = requestedRef;
  let { data } = await fetchGitHubJson<GitHubTreeResponse>(
    `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(name)}/git/trees/${encodeURIComponent(ref)}?recursive=1`,
  );

  if (!data && requestedRef === 'HEAD') {
    const defaultBranch = await getDefaultBranch(owner, name);
    if (defaultBranch) {
      ref = defaultBranch;
      ({ data } = await fetchGitHubJson<GitHubTreeResponse>(
        `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(name)}/git/trees/${encodeURIComponent(ref)}?recursive=1`,
      ));
    }
  }

  if (!data?.tree) return null;

  const entries: GitTreeEntry[] = data.tree.flatMap((entry) => {
    if (!entry.path || (entry.type !== 'blob' && entry.type !== 'tree')) return [];
    if (isBlockedPath(entry.path)) return [];
    return [
      {
        path: entry.path,
        type: entry.type,
        size: entry.size,
      },
    ];
  });

  return { entries, truncated: Boolean(data.truncated), ref };
}

function findEntry(entries: GitTreeEntry[], filePath: string): GitTreeEntry | undefined {
  return entries.find((entry) => entry.type === 'blob' && entry.path === filePath);
}

export async function getRepoFileContent(
  project: Project,
  ref: string,
  filePath: string,
  entries: GitTreeEntry[],
): Promise<FileContentResult> {
  const repo = project.repo;
  if (!repo) return { kind: 'error', path: filePath, message: 'Repository not configured.' };

  const blockedReason = isBlockedPath(filePath);
  if (blockedReason) return { kind: 'blocked', path: filePath, reason: blockedReason };

  const entry = findEntry(entries, filePath);
  if (!entry) return { kind: 'not-found', path: filePath };

  const size = entry.size ?? 0;
  if (isTooLarge(filePath, size)) return { kind: 'too-large', path: filePath, size };

  const rawUrl = toRawGitHubUrl(repo.owner, repo.name, ref, filePath);
  if (isImagePath(filePath)) {
    return { kind: 'image', path: filePath, url: rawUrl, size };
  }

  if (isBinaryPath(filePath)) {
    return { kind: 'binary', path: filePath, size };
  }

  try {
    const rawResponse = await fetch(rawUrl, { ...revalidate(), headers: getHeaders() });
    if (rawResponse.ok) {
      const content = await rawResponse.text();
      if (content.length > MAX_FILE_BYTES) {
        return { kind: 'too-large', path: filePath, size: content.length };
      }
      return { kind: 'text', path: filePath, content, size: size || content.length };
    }

    if (rawResponse.status !== 404) {
      return errorForStatus(filePath, rawResponse.status);
    }
  } catch {
    // Fall back to the contents API below.
  }

  const { data, status } = await fetchGitHubJson<GitHubContentsResponse>(
    `https://api.github.com/repos/${encodeURIComponent(repo.owner)}/${encodeURIComponent(repo.name)}/contents/${filePath
      .split('/')
      .map((segment) => encodeURIComponent(segment))
      .join('/')}?ref=${encodeURIComponent(ref)}`,
  );

  if (!data || typeof data.content !== 'string') {
    return status === 404
      ? { kind: 'not-found', path: filePath }
      : errorForStatus(filePath, status);
  }

  if (data.encoding !== 'base64') {
    return { kind: 'error', path: filePath, message: 'Unsupported file encoding.' };
  }

  const content = Buffer.from(data.content, 'base64').toString('utf8');
  if (content.length > MAX_FILE_BYTES) {
    return { kind: 'too-large', path: filePath, size: content.length };
  }

  return { kind: 'text', path: filePath, content, size: data.size ?? content.length };
}

function errorForStatus(filePath: string, status: number): FileContentResult {
  if (status === 404) return { kind: 'not-found', path: filePath };
  if (status === 403) {
    return {
      kind: 'error',
      path: filePath,
      message: 'GitHub rate limit reached or access was denied.',
    };
  }
  return { kind: 'error', path: filePath, message: 'Could not load this file from GitHub.' };
}
