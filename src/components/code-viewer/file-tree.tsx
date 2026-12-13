'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  File01Icon,
  Folder01Icon,
} from '@hugeicons/core-free-icons';
import type { GitTreeEntry } from '@/lib/github/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from 'cn';

type TreeNode = {
  name: string;
  path: string;
  type: 'blob' | 'tree';
  children?: TreeNode[];
};

function buildTree(entries: GitTreeEntry[]): TreeNode[] {
  const root: TreeNode[] = [];
  const dirs = new Map<string, TreeNode>();

  const sorted = [...entries].sort((a, b) => a.path.localeCompare(b.path));

  for (const entry of sorted) {
    const parts = entry.path.split('/');
    let children = root;
    let currentPath = '';

    for (let index = 0; index < parts.length; index += 1) {
      const part = parts[index];
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      const isLast = index === parts.length - 1;

      if (isLast) {
        if (entry.type === 'tree') {
          const existing = dirs.get(currentPath);
          if (!existing) {
            const node: TreeNode = { name: part, path: currentPath, type: 'tree', children: [] };
            dirs.set(currentPath, node);
            children.push(node);
          }
        } else {
          children.push({ name: part, path: currentPath, type: 'blob' });
        }
      } else {
        let dir = dirs.get(currentPath);
        if (!dir) {
          dir = { name: part, path: currentPath, type: 'tree', children: [] };
          dirs.set(currentPath, dir);
          children.push(dir);
        }
        children = dir.children ?? [];
      }
    }
  }

  function sortNodes(nodes: TreeNode[]) {
    nodes.sort((a, b) => {
      if (a.type !== b.type) return a.type === 'tree' ? -1 : 1;
      return a.name.localeCompare(b.name);
    });
    for (const node of nodes) {
      if (node.children) sortNodes(node.children);
    }
  }

  sortNodes(root);
  return root;
}

function getAncestorPaths(filePath: string | undefined): Set<string> {
  const ancestors = new Set<string>();
  if (!filePath) return ancestors;
  const parts = filePath.split('/');
  let current = '';
  for (let index = 0; index < parts.length - 1; index += 1) {
    current = current ? `${current}/${parts[index]}` : parts[index];
    ancestors.add(current);
  }
  return ancestors;
}

function TreeNodeItem({
  node,
  slug,
  currentPath,
  depth,
  ancestors,
  onNavigate,
}: {
  node: TreeNode;
  slug: string;
  currentPath?: string;
  depth: number;
  ancestors: Set<string>;
  onNavigate?: () => void;
}) {
  const isActive = node.type === 'blob' && node.path === currentPath;
  const [open, setOpen] = useState(ancestors.has(node.path));

  if (node.type === 'tree') {
    return (
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger
          className={cn(
            'flex w-full items-center gap-1.5 rounded-sm px-2 py-1 text-left text-xs text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50',
          )}
          style={{ paddingLeft: `${depth * 12 + 8}px` }}
        >
          <HugeiconsIcon
            icon={open ? ArrowDown01Icon : ArrowRight01Icon}
            className="size-3 shrink-0"
          />
          <HugeiconsIcon icon={Folder01Icon} className="size-3.5 shrink-0" />
          <span className="truncate">{node.name}</span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div>
            {node.children?.map((child) => (
              <TreeNodeItem
                key={child.path}
                node={child}
                slug={slug}
                currentPath={currentPath}
                depth={depth + 1}
                ancestors={ancestors}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }

  return (
    <Link
      href={`/projects/${slug}/code/${node.path}`}
      className={cn(
        'flex items-center gap-1.5 rounded-sm px-2 py-1 text-xs outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50',
        isActive ? 'bg-muted text-foreground' : 'text-muted-foreground',
      )}
      style={{ paddingLeft: `${depth * 12 + 8}px` }}
      aria-current={isActive ? 'page' : undefined}
      onClick={onNavigate}
    >
      <HugeiconsIcon icon={File01Icon} className="size-3.5 shrink-0" />
      <span className="truncate">{node.name}</span>
    </Link>
  );
}

export function FileTree({
  entries,
  slug,
  currentPath,
  onNavigate,
}: {
  entries: GitTreeEntry[];
  slug: string;
  currentPath?: string;
  onNavigate?: () => void;
}) {
  const tree = useMemo(() => buildTree(entries), [entries]);
  const ancestors = useMemo(() => getAncestorPaths(currentPath), [currentPath]);

  return (
    <nav aria-label="Repository files" className="py-2">
      {tree.map((node) => (
        <TreeNodeItem
          key={node.path}
          node={node}
          slug={slug}
          currentPath={currentPath}
          depth={0}
          ancestors={ancestors}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}
