import { asset } from '@/lib/site';

/**
 * The home page film: a short cut of the farm from the air, inside the greenhouse and at the packhouse.
 * The hero opens on plain navy and the film fades in. The oribi mascot is only the fallback: lib/effects.ts reveals it (class `film-off` on
 * .hero-media) when the film cannot play (reduced motion, data saving, a load error or a start that takes too long). Until then it is not shown and, being lazy, not downloaded.
 * lib/effects.ts also picks the size (720p or 1080p) and format (WebM or MP4) and plays the film only while the hero is on screen. Written as raw HTML so that `muted` reaches the
 * markup, which mobile browsers require before they autoplay.
 */
export function HeroFilm() {
  const img = (n: string) => asset(`/assets/img/${n}`);
  const video = `<video class="hero-film" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture data-src="${asset('/assets/video/oribi-hero')}"></video>`;
  return (
    <div className="hero-media" data-parallax="0.12">
      <div className="hero-poster hero-mascot">
        <figure className="hm-label">
          <span className="hm-arch">
            <svg className="hm-sprig" viewBox="0 0 120 220" aria-hidden="true">
              <path d="M60 218C58 170 54 120 62 60" />
              <path d="M58 180C40 172 26 158 22 140C40 142 54 154 58 172" /><path d="M59 150C78 142 92 126 96 108C78 112 64 126 60 142" />
              <path d="M60 120C44 110 34 94 34 76C50 82 60 98 61 112" /><path d="M61 92C76 84 86 68 88 52C74 58 64 72 62 86" />
              <path d="M62 62C56 48 56 32 62 18C68 32 68 48 62 62" />
            </svg>
            <svg className="hm-sprig r" viewBox="0 0 120 220" aria-hidden="true">
              <path d="M60 218C58 170 54 120 62 60" />
              <path d="M58 180C40 172 26 158 22 140C40 142 54 154 58 172" /><path d="M59 150C78 142 92 126 96 108C78 112 64 126 60 142" />
              <path d="M60 120C44 110 34 94 34 76C50 82 60 98 61 112" /><path d="M61 92C76 84 86 68 88 52C74 58 64 72 62 86" />
              <path d="M62 62C56 48 56 32 62 18C68 32 68 48 62 62" />
            </svg>
            <span className="hm-turn" data-turn style={{ '--sheet': `url(${img('oribi-mascot-turn.webp')})` } as React.CSSProperties}>
              <img
                src={img('oribi-mascot.webp')}
                srcSet={`${img('oribi-mascot-900.webp')} 520w, ${img('oribi-mascot.webp')} 1040w`}
                sizes="(max-width: 860px) 60vw, 30vw"
                alt="An illustrated oribi, the small antelope Oribi is named after"
                width={1040}
                height={1660}
                loading="lazy"
                decoding="async"
              />
              <i className="a" aria-hidden="true" /><i className="b" aria-hidden="true" />
            </span>
          </span>
          <figcaption><b>Oribi</b><em>Ourebia ourebi</em><small>Okahandja · Namibia</small></figcaption>
        </figure>
      </div>
      <div dangerouslySetInnerHTML={{ __html: video }} />
    </div>
  );
}

/** Turns the film off (and back on). With the film off, the oribi mascot stands in the hero. Wired in lib/effects.ts. */
export function FilmToggle() {
  return (
    <button className="film-toggle" type="button" aria-pressed="true" hidden>
      <span className="ft-icon" aria-hidden="true">
        <svg className="i-on" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="6" width="12" height="12" rx="2.5" /><path d="m15.5 10.5 5-3v9l-5-3" /></svg>
        <svg className="i-off" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="6" width="12" height="12" rx="2.5" /><path d="m15.5 10.5 5-3v9l-5-3M3 3l18 18" /></svg>
      </span>
      <span className="ft-label">Film on</span>
    </button>
  );
}

/** Sound control for the film's soundtrack. Started once per visit by lib/effects.ts. */
export function SoundToggle() {
  return (
    <button className="sound-toggle" type="button" aria-pressed="false" data-src={asset('/assets/audio/oribi-theme')} hidden>
      <span className="st-icon" aria-hidden="true">
        <svg className="i-on" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
          <path className="w1" d="M15.2 9.2a4 4 0 0 1 0 5.6" />
          <path className="w2" d="M17.8 6.6a7.7 7.7 0 0 1 0 10.8" />
        </svg>
        <svg className="i-off" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
          <path d="m16 9.5 5 5m0-5-5 5" />
        </svg>
      </span>
      <span className="st-label">Sound off</span>
    </button>
  );
}
