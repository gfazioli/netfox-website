import type { ComponentProps } from 'react';
import { ImageZoom } from '@/components/docs';
import { docsSizes } from './docs-sizes';

export type DocsImageProps = ComponentProps<typeof ImageZoom>;

/**
 * How wide a capture is in POINTS, which is the size it is drawn at.
 *
 * Every `public/screenshot-*.png` is a Retina capture. The ones under 1664px
 * wide, twice the column (the menu-bar panel, the Notch HUD, the port detail
 * sheets, the 560x500 widgets), are two pixels per point, and a docs page used
 * to draw each one a CSS pixel per file pixel: twice the size of the thing it
 * shows, and upscaled 2x on the Retina screens it was taken for. At 1440 the
 * menu-bar panel (812x944) stood 812 CSS px wide where the Mac draws it at
 * 406, and the port detail sheets (960-984px) filled the whole 832px column.
 * Halved, each is the size it is on the Mac, and sharp.
 *
 * The window shots are captured at 2x and delivered 2000px wide by Netfox's
 * `scripts/screenshots/shoot.sh`, so fewer than two per point (about 1.6 for
 * the 1280-point window); at 1000 they are wider than the column either way,
 * and do not move.
 *
 * Only a static import knows its size, and only the captures follow the 2x
 * rule: anything else (`history-ports.png`, `scanning-in-progress.png`) is
 * drawn as it was.
 */
function pointWidth(src: DocsImageProps['src']): number | undefined {
  if (typeof src !== 'object') {
    return undefined;
  }
  const image = 'default' in src ? src.default : src;
  return image.src.includes('/screenshot-') ? Math.round(image.width / 2) : undefined;
}

/**
 * A docs image: the engine's zoomable image, told how wide it is drawn. Every
 * Markdown image in `content/` comes here (`mdx-components.tsx`), imported by
 * the engine's `remark-static-images` from `public/`.
 *
 * Without `sizes`, next/image offers the srcset as 1x and 2x of the file's own
 * width, and the browser cannot know the column is narrower: the docs' 832px
 * column fetched the 2048px rendering on a laptop and the 3840px one on a
 * Retina laptop, and a phone fetched the 3840px one for a picture drawn 358px
 * wide (measured 2026-09-29, /docs/tools/overview; ported from
 * findergit-website, which measured the same). `docsSizes` follows the column
 * as it was measured, and a capture narrower than the column says its own
 * width.
 */
export function DocsImage(props: DocsImageProps) {
  const points = pointWidth(props.src);

  return (
    <ImageZoom
      sizes={docsSizes(points)}
      {...props}
      style={points ? { maxWidth: `min(100%, ${points}px)`, ...props.style } : props.style}
    />
  );
}
