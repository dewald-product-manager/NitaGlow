import { asset } from '@/lib/site';

/* (he-oribi on every animal: all page heroes share the About hero's ring and layout)
   The engraved animals that sit behind the editorial heroes, each drawn from a photograph in the same scratchboard
   hand: light ink lines on the deep navy, a fine gold rim. One per page, with a soft glow behind it. */
const ART = {
  oribi: { h: 2763, name: 'Oribi', latin: 'Ourebia ourebi' },
  gemsbok: { h: 2710, name: 'Gemsbok', latin: 'Oryx gazella' },
  buffalo: { h: 2418, name: 'Cape buffalo', latin: 'Syncerus caffer' },
  springbok: { h: 2114, name: 'Springbok', latin: 'Antidorcas marsupialis' },
  zebra: { h: 1773, name: 'Plains zebra', latin: 'Equus quagga' },
  eagle: { h: 1145, name: 'African fish eagle', latin: 'Haliaeetus vocifer' },
} as const;

export type Animal = keyof typeof ART;

export function HeroArt({ animal, bird }: { animal: Animal; bird?: boolean }) {
  const a = ART[animal];
  const src = (k: string, s = '') => asset(`/assets/img/${k}-engraving${s}.webp`);
  return (
    <div className={`he-bg he-oribi he-${animal}`} aria-hidden="true" data-turn>
      <span className="he-glow" />
      <img className="he-animal" src={src(animal)} srcSet={`${src(animal, '-900')} 1000w, ${src(animal)} 2000w`} sizes="(max-width: 860px) 90vw, 50vw" alt="" width={2000} height={a.h} decoding="async" />
      {bird && <img className="he-bird" src={src('eagle', '-900')} alt="" width={1000} height={573} decoding="async" />}
      <p className="he-cap"><b>{a.name}</b><em>{a.latin}</em></p>
    </div>
  );
}

/* the figure caption for a page's engraving, in the hero's section panel */
export function heroFig(animal: Animal) {
  const a = ART[animal];
  return <>Fig. 1&nbsp;&nbsp;The {a.name.toLowerCase().replace('african', 'African').replace('cape', 'Cape')} (<i>{a.latin}</i>).</>;
}
