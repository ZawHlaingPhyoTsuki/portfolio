import path from 'node:path';

const EXTENSION_LANGUAGE: Record<string, string> = {
  ts: 'ts',
  tsx: 'tsx',
  js: 'js',
  jsx: 'jsx',
  mjs: 'js',
  cjs: 'js',
  mts: 'ts',
  cts: 'ts',
  json: 'json',
  css: 'css',
  scss: 'scss',
  html: 'html',
  md: 'markdown',
  mdx: 'mdx',
  yml: 'yaml',
  yaml: 'yaml',
  prisma: 'prisma',
  rs: 'rust',
  toml: 'toml',
  sh: 'bash',
  bash: 'bash',
  zsh: 'bash',
  sql: 'sql',
  php: 'php',
  java: 'java',
  py: 'python',
  go: 'go',
  xml: 'xml',
  svg: 'xml',
  dockerfile: 'dockerfile',
  env: 'text',
  txt: 'text',
};

const NAME_LANGUAGE: Record<string, string> = {
  Dockerfile: 'dockerfile',
  Makefile: 'makefile',
  '.gitignore': 'text',
  '.dockerignore': 'text',
};

export function getLanguageForPath(filePath: string): string {
  const name = path.posix.basename(filePath);
  if (NAME_LANGUAGE[name]) return NAME_LANGUAGE[name];

  const ext = path.posix.extname(name).toLowerCase().replace('.', '');
  return EXTENSION_LANGUAGE[ext] ?? 'text';
}
