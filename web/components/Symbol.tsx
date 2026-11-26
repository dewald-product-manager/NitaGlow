/* The Oribi buck: a bust of the oribi in profile (pointed muzzle, two short straight horns, the large ear, the neck
   running into the chest), one solid shape with the eye left open. Drawn on a 100 x 100 grid. */
export const BUCK_PATH =
  'M9.6 51.2C15.4 44 25.2 37.8 36.4 34.6C37.6 26 39 17.6 41.2 10.2C42.6 17.6 43.6 25.6 44.2 32.8C45.4 25.4 46.8 17.8 49.2 11C50.4 18.2 51.2 25.6 51.4 32.6C55.4 25.8 61.4 16.6 70 9.4C69.2 18.6 64.6 29.6 58.4 38C60.6 50.4 66.2 63.6 74.2 75.4C79.6 83 83.6 89.4 86 96L54.2 96C52.6 86.6 48.6 77.2 42.4 69.4C36.8 62.6 30.6 58.6 23.8 57.2C18.6 56.2 13.6 55 10.4 53.6C9.2 53 9 51.8 9.6 51.2Z';
export const BUCK_EYE = { cx: 31.4, cy: 41.6, r: 2.2 };

/** `tight` crops the frame to the drawing itself, for setting it beside type at an exact height. */
export function Buck({ size = 32, className = '', tight = false }: { size?: number; className?: string; tight?: boolean }) {
  return (
    <svg className={`buck ${className}`.trim()} viewBox={tight ? '9 9 78 87' : '0 0 100 100'} width={tight ? Math.round(size * 78 / 87) : size} height={size} aria-hidden="true" focusable="false">
      <mask id="buck-eye"><rect width="100" height="100" fill="#fff" /><circle {...BUCK_EYE} fill="#000" /></mask>
      <path d={BUCK_PATH} fill="currentColor" mask="url(#buck-eye)" />
    </svg>
  );
}
