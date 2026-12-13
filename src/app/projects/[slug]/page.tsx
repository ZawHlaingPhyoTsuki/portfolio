import type { Metadata } from 'next';
import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon, SourceCodeIcon } from '@hugeicons/core-free-icons';
import { buttonVariants } from '@/components/ui/button';
import { visibleProjects } from '@/data';
import { findSkill } from '@/data/lib/skill-icons';
import { pageMeta } from '@/lib/seo';
import { OutlineDashedBadge } from '@/components/outline-dashed-badge';
import { SkillIcon } from '@/components/skill-icon';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

type Props = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return visibleProjects.find((project) => project.slug === slug);
}

function hasCaseStudy(slug: string) {
  return fs.existsSync(path.join(process.cwd(), 'src/content/projects', `${slug}.mdx`));
}

export function generateStaticParams() {
  return visibleProjects.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return pageMeta('Project not found | Zaw Hlaing Phyo', 'Project not found.', '/projects');
  }

  return pageMeta(
    `${project.title} | Zaw Hlaing Phyo`,
    project.description,
    `/projects/${project.slug}`,
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const repoUrl = project.repo
    ? `https://github.com/${project.repo.owner}/${project.repo.name}/tree/${project.repo.branch ?? 'main'}`
    : project.githubUrl;
  const showCodeTab = Boolean(project.codeViewer && project.repo && repoUrl);
  const caseStudyExists = hasCaseStudy(slug);
  const CaseStudy = caseStudyExists
    ? (await import(`@/content/projects/${slug}.mdx`)).default
    : null;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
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
            <BreadcrumbPage>{project.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="space-y-4">
        <div className="space-y-2">
          <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
            {project.role}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {project.technologies.map((tech) =>
            findSkill(tech)?.icon ? (
              <Tooltip key={tech}>
                <TooltipTrigger>
                  <SkillIcon key={tech} name={tech} alt={tech} className="h-5" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{tech}</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              <OutlineDashedBadge key={tech} title={tech} className="px-2 py-1 text-xs">
                {tech}
              </OutlineDashedBadge>
            ),
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-sm font-mono text-2xs uppercase tracking-widest text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span>Live site</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-sm font-mono text-2xs uppercase tracking-widest text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span>Source</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ) : null}
          {showCodeTab ? (
            <Link
              href={`/projects/${project.slug}/code`}
              className="group inline-flex items-center gap-1 rounded-sm font-mono text-2xs uppercase tracking-widest text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span>Browse code</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          ) : null}
        </div>
      </header>

      <div className="mt-6 overflow-hidden rounded-lg border border-border">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          width={1200}
          height={630}
          sizes="(min-width: 768px) 768px, 100vw"
          className="h-auto w-full object-cover object-top"
        />
      </div>

      <Tabs defaultValue="overview" className="mt-8">
        <TabsList variant="line">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="case-study">Case study</TabsTrigger>
          {showCodeTab ? <TabsTrigger value="code">Code</TabsTrigger> : null}
        </TabsList>

        <TabsContent value="overview" className="pt-4">
          <div className="space-y-4 text-sm leading-6 text-muted-foreground">
            <div>
              <h2 className="text-sm font-semibold text-foreground">About this project</h2>
              <p className="mt-2">{project.description}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-foreground">Stack</h2>
              <p className="mt-2">{project.technologies.join(', ')}</p>
            </div>
            {project.status ? (
              <div>
                <h2 className="text-sm font-semibold text-foreground">Status</h2>
                <p className="mt-2">{project.status}</p>
              </div>
            ) : null}
          </div>
        </TabsContent>

        <TabsContent value="case-study" className="pt-4">
          {CaseStudy ? (
            <article className="max-w-none">
              <CaseStudy />
            </article>
          ) : (
            <p className="text-sm leading-6 text-muted-foreground">
              [TODO: add case study for this project.]
            </p>
          )}
        </TabsContent>

        {showCodeTab ? (
          <TabsContent value="code" className="pt-4">
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <p className="text-sm leading-6 text-muted-foreground">
                Browse a read-only mirror of the public repository, or open it on GitHub.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${project.slug}/code`}
                  className={buttonVariants({ size: 'sm' })}
                >
                  <HugeiconsIcon icon={SourceCodeIcon} data-icon="inline-start" />
                  <span>Browse code</span>
                </Link>
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  <span>Open on GitHub</span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" />
                </a>
              </div>
            </div>
          </TabsContent>
        ) : null}
      </Tabs>
    </main>
  );
}
