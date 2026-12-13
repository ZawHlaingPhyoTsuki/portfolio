// oxlint-disable next/no-img-element
import { LightboxItem, LightboxItemCaption } from '@/components/ui/lightbox';

export type MasonryItem = {
  id: string;
  src: string;
  alt: string;
  ratio?: number;
  title?: string;
  subtitle?: string;
};

export function MasonryGrid({
  items,
  columnsClassName = 'columns-1 sm:columns-2 lg:columns-3',
}: {
  items: MasonryItem[];
  columnsClassName?: string;
}) {
  return (
    <div className={columnsClassName + ' gap-4'}>
      {items.map((item) => {
        const ratio = item.ratio ?? 1;
        const width = 1200;
        const height = Math.round(width / ratio);

        return (
          <figure
            key={item.id}
            className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-border bg-muted"
          >
            <LightboxItem href={item.src} width={width} height={height} className="block">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
                style={{ aspectRatio: ratio }}
              />
              <LightboxItemCaption>{item.alt}</LightboxItemCaption>
            </LightboxItem>
          </figure>
        );
      })}
    </div>
  );
}
