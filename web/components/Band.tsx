import type { ReactNode } from 'react';
import { asset } from '@/lib/site';

/* A band across the page: words on beige, on the page's own column, and one clear photograph beside them that runs to the
   edge of the window (above the words on a phone). One shape for the quotes between sections, the opening of the fish story
   and the next step at the end of every page. Its styles are in styles/band.css; its class names are used nowhere else. */

/* a smaller copy for phones, where there is one: [width of the full picture, the smaller file, its width] */
const SMALL: Record<string, [number, string, number]> = {
  'produce-greens.webp': [2000, 'produce-greens-1200.webp', 1200],
  'spring-onions.webp': [1920, 'spring-onions-900.webp', 900],
  'tilapia-surface.webp': [2000, 'tilapia-surface-900.webp', 1200],
  'potato-hydroponic.webp': [1448, 'potato-hydroponic-900.webp', 900],
  'team-hairnets.webp': [1920, 'team-hairnets-900.webp', 1200],
  'greenhouse-rows.webp': [1920, 'greenhouse-rows-900.webp', 900],
  'beds-wide.webp': [1920, 'beds-wide-900.webp', 900],
};

type Props = {
  image: string;
  /** what the picture shows; left empty when it only sets the scene */
  alt?: string;
  /** which part of the picture to keep, as in object-position */
  focus?: string;
  /** a section of its own, or part of one */
  as?: 'section' | 'div';
  className?: string;
  'aria-label'?: string;
  children: ReactNode;
};

export function Band({ image, alt = '', focus, as: Tag = 'section', className = '', children, ...rest }: Props) {
  const small = SMALL[image];
  const src = asset(`/assets/img/${image}`);
  return (
    <Tag className={`bd ${className}`.trim()} aria-label={rest['aria-label']}>
      <div className="bd-ph">
        <img
          src={src}
          srcSet={small ? `${asset(`/assets/img/${small[1]}`)} ${small[2]}w, ${src} ${small[0]}w` : undefined}
          sizes={small ? '(max-width: 860px) 100vw, 46vw' : undefined}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={focus ? { objectPosition: focus } : undefined}
        />
      </div>
      <div className="wrap bd-in">
        <div className="bd-copy">{children}</div>
      </div>
    </Tag>
  );
}

/** A line worth stopping at, between two sections. */
export function QuoteBand({ label, quote, by, ...band }: Omit<Props, 'children'> & { label: string; quote: string; by: string }) {
  return (
    <Band {...band}>
      <div className="sec-label reveal">{label}</div>
      <p className="bd-q reveal">{quote}</p>
      <p className="bd-by reveal">{by}</p>
    </Band>
  );
}
