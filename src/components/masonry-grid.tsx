// oxlint-disable next/no-img-element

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
      {items.map((item) => (
        <figure
          key={item.id}
          className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-border bg-muted"
        >
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
            style={{ aspectRatio: item.ratio }}
          />
        </figure>
      ))}
    </div>
  );
}
