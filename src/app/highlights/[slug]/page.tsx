import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { highlights } from '@/data';
import { pageMeta } from '@/lib/seo';
import { FadeUp } from '@/components/motion/fade-up';
import { SectionHeading } from '@/components/section-heading';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { MasonryGrid } from '@/components/masonry-grid';
import {
  Lightbox,
  LightboxCaption,
  LightboxClose,
  LightboxContent,
  LightboxCounter,
  LightboxNext,
  LightboxPrevious,
} from '@/components/ui/lightbox';

type Props = {
  params: Promise<{ slug: string }>;
};

function getHighlight(slug: string) {
  return highlights.find((item) => item.slug === slug);
}

export function generateStaticParams() {
  return highlights.filter((item) => item.slug).map((item) => ({ slug: item.slug as string }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getHighlight(slug);

  if (!item) {
    return pageMeta('Highlight not found | Zaw Hlaing Phyo', 'Highlight not found.', '/highlights');
  }

  return pageMeta(`${item.title} | Zaw Hlaing Phyo`, item.description, `/highlights/${item.slug}`);
}

export default async function HighlightDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getHighlight(slug);

  if (!item) {
    notFound();
  }

  const photos = (item.photos ?? []).map((photo, index) => ({
    id: `${item.slug ?? item.title}-${index}`,
    src: photo.src,
    alt: photo.alt,
    ratio: photo.ratio ?? 1,
  }));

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
                <BreadcrumbLink render={<Link href="/highlights" />}>Highlights</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{item.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <header className="space-y-3">
            <p className="font-mono text-2xs uppercase tracking-widest text-muted-foreground">
              {item.category} · {item.period}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {item.title}
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {item.description}
            </p>
          </header>
        </FadeUp>

        {item.details?.length ? (
          <FadeUp delay={0.05}>
            <section className="mt-10">
              <SectionHeading className="mb-4">Event details</SectionHeading>
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {item.details.map((detail) => (
                  <li key={detail} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeUp>
        ) : null}

        {item.contributions?.length ? (
          <FadeUp delay={0.1}>
            <section className="mt-10">
              <SectionHeading className="mb-4">What I did</SectionHeading>
              <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
                {item.contributions.map((contribution) => (
                  <li key={contribution} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                    />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeUp>
        ) : null}

        {photos.length > 0 ? (
          <FadeUp delay={0.15}>
            <section className="mt-10">
              <SectionHeading className="mb-4">Photos</SectionHeading>
              <MasonryGrid items={photos} />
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
