import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons';
import { projects } from '@/data';
import { findSkill } from '@/data/lib/skill-icons';
import { pageMeta } from '@/lib/seo';
import { FadeUp } from '@/components/motion/fade-up';
import { SectionHeading } from '@/components/section-heading';
import { OutlineDashedBadge } from '@/components/outline-dashed-badge';
import { SkillIcon } from '@/components/skill-icon';
import {
  Lightbox,
  LightboxCaption,
  LightboxClose,
  LightboxContent,
  LightboxCounter,
  LightboxItem,
  LightboxItemCaption,
  LightboxNext,
  LightboxPrevious,
} from '@/components/ui/lightbox';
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
  return projects.find((item) => item.slug === slug);
}

export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getProject(slug);

  if (!item) {
    return pageMeta('Project not found | Zaw Hlaing Phyo', 'Project not found.', '/projects');
  }

  return pageMeta(`${item.title} | Zaw Hlaing Phyo`, item.description, `/projects/${item.slug}`);
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getProject(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Lightbox className="contents">
        <FadeUp>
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
                <BreadcrumbPage>{item.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <header className="space-y-3">
            <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
              {item.role}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {item.title}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {item.longDescription ?? item.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {item.liveUrl && (
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 rounded-sm font-mono text-2xs uppercase tracking-widest text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <span>Visit Site</span>
                  <HugeiconsIcon
                    icon={ArrowUpRight01Icon}
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}
              <a
                href={item.githubUrl}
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
            </div>
          </header>
        </FadeUp>

        <FadeUp delay={0.05}>
          <LightboxItem
            href={item.image}
            width={1600}
            height={1000}
            className="mt-8 block overflow-hidden rounded-lg border border-border"
          >
            <Image
              src={item.image}
              alt={`${item.title} screenshot`}
              width={1200}
              height={630}
              sizes="(min-width: 768px) 768px, 100vw"
              unoptimized={item.image.endsWith('.svg')}
              className="h-auto w-full object-cover object-top"
            />
            <LightboxItemCaption>{`${item.title} screenshot`}</LightboxItemCaption>
          </LightboxItem>
        </FadeUp>

        {item.highlights?.length ? (
          <FadeUp delay={0.1}>
            <section className="mt-10">
              <SectionHeading className="mb-4">Highlights</SectionHeading>
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeUp>
        ) : null}

        <FadeUp delay={0.15}>
          <section className="mt-10">
            <SectionHeading className="mb-4">Tech stack</SectionHeading>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {item.technologies.map((tech) => {
                const skill = findSkill(tech);
                return (
                  <OutlineDashedBadge key={tech} title={tech} className="gap-1.5 px-2 py-1 text-xs">
                    {skill?.icon ? <SkillIcon name={tech} alt="" className="h-4" /> : null}
                    {tech}
                  </OutlineDashedBadge>
                );
              })}
            </div>
          </section>
        </FadeUp>

        {item.screenshots?.length ? (
          <FadeUp delay={0.2}>
            <section className="mt-10">
              <SectionHeading className="mb-4">Screenshots</SectionHeading>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {item.screenshots.map((shot) => (
                  <LightboxItem
                    key={shot.src}
                    href={shot.src}
                    width={1600}
                    height={1000}
                    className="block overflow-hidden rounded-lg border border-border"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={1200}
                      height={630}
                      sizes="(min-width: 640px) 50vw, 100vw"
                      unoptimized={shot.src.endsWith('.svg')}
                      className="h-auto w-full object-cover object-top"
                    />
                    <LightboxItemCaption>{shot.alt}</LightboxItemCaption>
                  </LightboxItem>
                ))}
              </div>
            </section>
          </FadeUp>
        ) : null}

        <LightboxContent>
          <LightboxCounter />
          <LightboxClose />
          <LightboxPrevious />
          <LightboxNext />
          <LightboxCaption />
        </LightboxContent>
      </Lightbox>
    </main>
  );
}
