import { asset } from '@/lib/site';

/**
 * The home page film: a short cut of the farm from the air, inside the greenhouse and at the packhouse.
 * The poster shows straight away; lib/effects.ts picks the size (720p or 1080p) and format (WebM or MP4),
 * plays it only while the hero is on screen, and skips it for reduced motion or data saving. Written as raw HTML so that `muted` reaches the
 * markup, which mobile browsers require before they autoplay.
 */
export function HeroFilm() {
  const poster = asset('/assets/img/hero-video-poster.jpg');
  const video = `<video class="hero-film" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture data-src="${asset('/assets/video/oribi-hero')}"></video>`;
  return (
    <div className="hero-media" data-parallax="0.12">
      <img className="hero-poster" src={poster} alt="Aerial view of the Oribi farm outside Okahandja: white-roofed greenhouse bays and a green net house in dry Namibian bushveld" width={1600} height={900} fetchPriority="high" decoding="async" />
      <div dangerouslySetInnerHTML={{ __html: video }} />
    </div>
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
