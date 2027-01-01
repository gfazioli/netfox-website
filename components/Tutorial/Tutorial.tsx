import { docsSizes } from '@/components/DocsImage/docs-sizes';
import config from '@/config';
import { TutorialPlayer } from './TutorialPlayer';
import { clock, isoDuration, tutorial, TUTORIALS_PLAYLIST, twoDigits } from './tutorials';

const BASE = config.metadata.metadataBase.toString().replace(/\/$/, '');

interface TutorialProps {
  /** The film's number in the series, as in `tutorials.ts`. */
  n: number;
  /** How wide the poster is drawn, as an image's `sizes`: the docs column, unless told. */
  sizes?: string;
  /**
   * Describe the film to search engines, with a VideoObject: on its docs page,
   * the one place whose subject the film is. Google takes a video from its
   * watch page and lets other pages show it too, so a page that embeds the film
   * beside its own content (the home page) leaves this off: one description of
   * a film on the site, with one page to point at.
   * https://developers.google.com/search/docs/appearance/video#watch-page
   */
  describe?: boolean;
}

/**
 * One Netfox Tutorial in a docs page, in the section that covers what it does,
 * or on the home page (`RaycastSection`).
 *
 * A server component: the caption, the link to the series and the VideoObject
 * are in the served HTML, for a crawler and for a reader without scripts. Only
 * the frame is a client component (`TutorialPlayer`), and it loads nothing from
 * YouTube until the reader asks for the film. Its styles are global
 * (`.nf-tutorial` in `app/global.css`), as `MascotNote`'s are: a CSS module
 * reached through `mdx-components.ts` can put one more render-blocking
 * stylesheet on every page.
 */
export function Tutorial({ n, sizes = docsSizes(), describe = true }: TutorialProps) {
  const film = tutorial(n);
  const number = twoDigits(film.n);
  const poster = `/tutorials/netfox-tutorial-${number}.jpg`;

  // https://developers.google.com/search/docs/appearance/structured-data/video
  const videoObject = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${film.title} | Netfox Tutorial ${number}`,
    description: film.summary,
    thumbnailUrl: `${BASE}${poster}`,
    uploadDate: film.published,
    duration: isoDuration(film.seconds),
    embedUrl: `https://www.youtube-nocookie.com/embed/${film.id}`,
    url: `https://www.youtube.com/watch?v=${film.id}`,
    inLanguage: 'en',
    publisher: { '@id': `${BASE}/#org` },
  };

  return (
    <figure className="nf-tutorial">
      <TutorialPlayer
        id={film.id}
        poster={poster}
        name={`Netfox Tutorial ${number}: ${film.title} (${clock(film.seconds)})`}
        sizes={sizes}
        burnedIn={film.burnedIn}
      />
      <figcaption>
        {`Netfox Tutorial ${number} · ${film.title} · ${clock(film.seconds)} · `}
        <a href={TUTORIALS_PLAYLIST}>All the tutorials</a>
      </figcaption>
      {describe && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoObject) }}
        />
      )}
    </figure>
  );
}
