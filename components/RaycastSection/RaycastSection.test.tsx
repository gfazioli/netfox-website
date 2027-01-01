import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import HomePage from '@/app/page';
import { fireEvent, render, screen, within } from '@/test-utils';
import { MantineProvider } from '@mantine/core';
import { RaycastFilm } from './RaycastFilm';
import { RaycastSection } from './RaycastSection';

const ROOT = join(__dirname, '..', '..');
const docs = readFileSync(join(ROOT, 'content', 'raycast.mdx'), 'utf8');

/**
 * The anchors /docs/raycast serves: its headings through the real slugger, in
 * the page's order, as `remark-heading-ids` does it. In a process of its own,
 * because `github-slugger` is ESM only, which Jest cannot load.
 */
function anchors(): string[] {
  const headings = [...docs.matchAll(/^#{1,6} (.+)$/gm)].map((m) => m[1]);
  const script = `import Slugger from 'github-slugger';
    const slugger = new Slugger();
    console.log(JSON.stringify(JSON.parse(process.argv[1]).map((h) => slugger.slug(h))));`;
  return JSON.parse(
    execFileSync(
      process.execPath,
      ['--input-type=module', '-e', script, JSON.stringify(headings)],
      { cwd: ROOT, encoding: 'utf8' }
    )
  );
}

const section = () => render(<RaycastSection film={<RaycastFilm />} />).container;
const words = (text: string) => text.replace(/\s+/g, ' ');

describe('RaycastSection', () => {
  it('links every command, and @netfox, to a heading /docs/raycast has', () => {
    const container = section();
    const rows = within(container)
      .getAllByRole('list')
      .slice(0, 2)
      .flatMap((list) => within(list).getAllByRole('link'));
    expect(rows.map((row) => row.querySelector('span > span')!.textContent)).toEqual([
      'Devices',
      'New Devices',
      'New Devices Menu Bar',
      'Exposed Services',
      'This Mac’s Listeners',
      '@netfox',
    ]);

    const ids = anchors();
    expect(ids).toContain('devices'); // the net is looking in the right place
    const links = [...container.querySelectorAll('a[href^="/docs/"]')].map((a) =>
      a.getAttribute('href')!.split('#')
    );
    expect(links.length).toBe(rows.length + 1); // and "How to set it up"
    for (const [page, hash] of links) {
      expect(page).toBe('/docs/raycast');
      expect(ids).toContain(hash);
    }
  });

  it('asks for what /docs/raycast asks for', () => {
    const text = words(section().textContent!);
    const page = words(docs);
    for (const need of [
      // The bold ones are read off the page, so a new version there fails here.
      ...[...page.matchAll(/\*\*((?:Netfox|Raycast) [\d.]+(?: or later)?)\*\*/g)].map((m) => m[1]),
      'Allow AI assistants and Raycast',
      'off by default',
      'macOS Tahoe with Apple silicon',
      'part of Raycast Pro',
    ]) {
      expect(page).toContain(need);
      expect(text).toContain(need);
    }
    expect(text).toContain('Netfox 0.64 or later');
    expect(text).toContain('Raycast 2');
  });

  it('sends the button to the Store, and marks the affiliate link', () => {
    section();
    expect(screen.getByRole('link', { name: 'Install from the Raycast Store' })).toHaveAttribute(
      'href',
      'https://www.raycast.com/Undolog/netfox'
    );
    const affiliate = screen.getByRole('link', { name: 'Get Raycast' });
    expect(affiliate).toHaveAttribute('href', 'https://raycast.com/?via=undolog');
    expect(affiliate).toHaveAttribute('rel', 'sponsored noopener');
  });

  it('plays the film in its place on a click', () => {
    const container = section();
    expect(container.querySelector('iframe')).toBeNull();
    fireEvent.click(screen.getByRole('link', { name: /Play Netfox Tutorial 11/ }));
    expect(container.querySelector('iframe')!.src).toContain('/embed/byEFFAUodMw?autoplay=1');
  });
});

describe('the home page, as served', () => {
  it('has the section between the native-app one and the last call, and only links to YouTube', async () => {
    // No `fetch` in jsdom: the release strip falls back to the config, as offline.
    const html = renderToString(<MantineProvider>{await HomePage()}</MantineProvider>);

    const at = (needle: string) => html.indexOf(needle);
    expect(at('native SwiftUI')).toBeGreaterThan(0);
    expect(at('id="raycast"')).toBeGreaterThan(at('native SwiftUI'));
    expect(at('Know your network. Always.')).toBeGreaterThan(at('id="raycast"'));

    // A frame, a picture, a preconnect or a script of YouTube's would each ask
    // it for something before Play; a link's `href` asks for nothing.
    expect(html).toContain('href="https://www.youtube.com/watch?v=byEFFAUodMw"');
    const withoutLinks = html.replace(/(<a\b[^>]*?) href="[^"]*"/g, '$1');
    expect(withoutLinks).not.toMatch(/youtu\.?be|ytimg|googlevideo/i);
    // The film is described on /docs/raycast, its page, and not here.
    expect(html).not.toContain('VideoObject');
  });
});
