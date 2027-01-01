import { Tutorial } from '@/components/Tutorial/Tutorial';

/**
 * How wide the film is drawn, for its poster: one column up to 62em, then the
 * Container (71.25rem at most, 2rem of padding) less the launcher's 27rem and
 * the 2.5rem gap. Change it with `.stage` in RaycastSection.module.css.
 */
const SIZES =
  '(width <= 62em) calc(100vw - 2rem), (width < 71.25em) calc(100vw - 31.5rem), 39.75rem';

/**
 * Tutorial 11, as the home page shows it. A server component, handed to
 * `RaycastSection` by the page: imported from the section's own code it would
 * put the whole series' list in the home page's scripts.
 *
 * Without its VideoObject (`describe`): the film's page is /docs/raycast.
 */
export function RaycastFilm() {
  return <Tutorial n={11} sizes={SIZES} describe={false} />;
}
