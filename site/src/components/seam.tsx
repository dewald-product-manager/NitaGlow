/*
  Curved seam between sections: one gentle spline, filled with the colour of
  the section it leads into. Decorative only.
*/
const PATHS = {
  // Exact parabola, crest at the golden section (see studio-shapes.css).
  c382: "M0 38.208 Q720 -61.812 1440 100 V100 H0 Z",
  swell:
    "M0 68 C98.8854 68 197.7709 68 296.6563 58.1667 C395.5418 48.3333 494.4272 28.6667 593.3126 18.8333 C692.1981 9 791.0835 9 889.9689 9 C951.0835 9 1012.1981 9 1073.3126 17.1667 C1134.4272 25.3333 1195.5418 41.6667 1256.6563 49.8333 C1317.7709 58 1378.8854 58 1440 58 V100 H0 Z",
  rise: "M0 74 C160 74 320 74 480 63.8333 C640 53.6667 800 33.3333 960 23.1667 C1120 13 1280 13 1440 13 V100 H0 Z",
  fall: "M0 13 C160 13 320 13 480 23.1667 C640 33.3333 800 53.6667 960 63.8333 C1120 74 1280 74 1440 74 V100 H0 Z",
} as const;

export type SeamShape = keyof typeof PATHS;

export function Seam({
  shape = "swell",
  color,
  flip = false,
  className = "",
}: {
  shape?: SeamShape;
  /** Fill: the colour of the section below (or above, when flipped). */
  color: string;
  /** Hang from the top edge instead of rising from the bottom. */
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={`seam ${flip ? "-scale-y-100" : ""} ${className}`}
      style={{ color }}
    >
      <path d={PATHS[shape]} fill="currentColor" />
    </svg>
  );
}
