export type GitTreeEntry = {
  path: string;
  type: 'blob' | 'tree';
  size?: number;
};

export type RepoTreeResult = {
  entries: GitTreeEntry[];
  truncated: boolean;
  ref: string;
};

export type FileContentResult =
  | { kind: 'text'; path: string; content: string; size: number }
  | { kind: 'image'; path: string; url: string; size: number }
  | { kind: 'binary'; path: string; size: number }
  | { kind: 'too-large'; path: string; size: number }
  | { kind: 'blocked'; path: string; reason: string }
  | { kind: 'not-found'; path: string }
  | { kind: 'error'; path: string; message: string };

export type RepoFile = {
  path: string;
  name: string;
  size?: number;
};
