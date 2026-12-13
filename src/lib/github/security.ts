import path from 'node:path';

const BLOCKED_FILE_NAMES = new Set([
  '.env',
  '.env.local',
  '.env.development',
  '.env.production',
  '.env.test',
  '.env.example',
]);

const BLOCKED_PATH_SEGMENTS = new Set(['node_modules', '.git']);

const BINARY_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.ico',
  '.bmp',
  '.avif',
  '.mp4',
  '.mp3',
  '.wav',
  '.ogg',
  '.pdf',
  '.zip',
  '.gz',
  '.tar',
  '.7z',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
  '.otf',
  '.exe',
  '.dll',
  '.so',
  '.dylib',
]);

const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.svg',
  '.avif',
  '.bmp',
  '.ico',
]);

const LOCKFILES = new Set([
  'pnpm-lock.yaml',
  'package-lock.json',
  'yarn.lock',
  'bun.lock',
  'bun.lockb',
  'composer.lock',
  'Cargo.lock',
]);

export const MAX_FILE_BYTES = 200 * 1024;
export const MAX_LOCKFILE_BYTES = 100 * 1024;
export const MAX_HIGHLIGHT_BYTES = 100 * 1024;

export function normalizeRepoPath(input: string[] | undefined): string | null {
  if (!input || input.length === 0) return '';

  for (const segment of input) {
    if (!segment) return null;
    if (segment === '.' || segment === '..') return null;
    if (segment.includes('\\') || segment.includes('\0')) return null;
  }

  const joined = input.join('/');
  const normalized = path.posix.normalize(joined);

  if (normalized === '.' || normalized === '') return '';
  if (normalized.startsWith('../') || normalized === '..') return null;
  if (normalized.includes('\\')) return null;

  return normalized;
}

export function isBlockedPath(filePath: string): string | null {
  const segments = filePath.split('/');
  const name = segments[segments.length - 1] ?? filePath;

  if (segments.some((segment) => BLOCKED_PATH_SEGMENTS.has(segment))) {
    return 'This path is not available.';
  }

  if (name === '.env' || name.startsWith('.env.')) {
    return 'This file is not available.';
  }

  if (BLOCKED_FILE_NAMES.has(name)) {
    return 'This file is not available.';
  }

  return null;
}

export function isBinaryPath(filePath: string): boolean {
  const ext = path.posix.extname(filePath).toLowerCase();
  return BINARY_EXTENSIONS.has(ext);
}

export function isImagePath(filePath: string): boolean {
  const ext = path.posix.extname(filePath).toLowerCase();
  return IMAGE_EXTENSIONS.has(ext);
}

export function isLockfile(filePath: string): boolean {
  const name = path.posix.basename(filePath);
  return LOCKFILES.has(name);
}

export function isTooLarge(filePath: string, size: number): boolean {
  if (size > MAX_FILE_BYTES) return true;
  if (isLockfile(filePath) && size > MAX_LOCKFILE_BYTES) return true;
  return false;
}

export function toRawGitHubUrl(owner: string, repo: string, ref: string, filePath: string): string {
  const encodedPath = filePath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `https://raw.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(ref)}/${encodedPath}`;
}

export function toGitHubBlobUrl(
  owner: string,
  repo: string,
  ref: string,
  filePath: string,
): string {
  const encodedPath = filePath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/blob/${encodeURIComponent(ref)}/${encodedPath}`;
}
