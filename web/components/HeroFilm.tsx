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
      <img className="hero-poster" src={poster} alt="Aerial view of the Oribi farm outside Okahandja: white-roofed greenhouse bays and a green net house in dry Namibian bushveld" width={1600} height={900} fetchPriority="high" />
      <div dangerouslySetInnerHTML={{ __html: video }} />
    </div>
  );
}
