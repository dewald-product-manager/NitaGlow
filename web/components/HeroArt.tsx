import { asset } from '@/lib/site';

/**
 * The photograph in an editorial page hero: one of the farm's own photographs in a square frame to the right of the
 * headline (styles/minimal.css). Decorative: the heading says what the page is about.
 */
const PHOTOS = {
  team: { src: 'team-hairnets', pos: '38% 50%' },
  hands: { src: 'hands-red', pos: '52% 50%' },
  fish: { src: 'tilapia-hands', pos: '46% 50%' },
  shelf: { src: 'herbs-shelf', pos: '50% 50%' },
  potatoes: { src: 'potato-hydroponic', pos: '30% 50%' },
  harvest: { src: 'harvest-crates', pos: '50% 40%' },
} as const;

export type HeroPhotoName = keyof typeof PHOTOS;

export function HeroPhoto({ name }: { name: HeroPhotoName }) {
  const p = PHOTOS[name];
  const src = (s = '') => asset(`/assets/img/${p.src}${s}.webp`);
  return (
    <div className="he-photo" aria-hidden="true">
      <img src={src()} srcSet={`${src('-900')} 900w, ${src()} 1920w`} sizes="(max-width: 860px) 56vw, 34vw" alt="" style={{ objectPosition: p.pos }} fetchPriority="high" decoding="async" />
    </div>
  );
}
