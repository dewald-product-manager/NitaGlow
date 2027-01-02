export function horizontalTarget(args: {
  left: number;
  width: number;
  scrollLeft: number;
  viewportLeft: number;
  viewportWidth: number;
  scrollWidth: number;
  inset?: number;
}): number;
export function scrollRangeTo(
  container: HTMLElement | null,
  target: HTMLElement | null,
  options?: { reduced?: boolean },
): void;
export function attachSoftEntrances(root?: Document | HTMLElement): () => void;
