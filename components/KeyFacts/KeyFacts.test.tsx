import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@/test-utils';
import { Fact, KeyFacts } from './KeyFacts';

const tools = join(process.cwd(), 'content/tools');
const pages = readdirSync(tools).filter((name) => name.endsWith('.mdx'));

describe('KeyFacts', () => {
  it('is a named region whose facts are terms and definitions', () => {
    render(
      <KeyFacts>
        <Fact label="Talks to">Nothing</Fact>
      </KeyFacts>
    );
    expect(screen.getByRole('region', { name: 'Key facts' })).toBeInTheDocument();
    expect(screen.getByRole('term')).toHaveTextContent('Talks to');
    expect(screen.getByRole('definition')).toHaveTextContent('Nothing');
  });

  it('finds the pages it checks', () => {
    expect(pages.length).toBeGreaterThanOrEqual(6);
  });

  // The box is where a reader sees what a tool contacts, so a new tool's page
  // does not ship without it.
  it.each(pages)('says what %s replaces and what it talks to', (page) => {
    const source = readFileSync(join(tools, page), 'utf8');
    const box = source.match(/<KeyFacts>[\s\S]*?<\/KeyFacts>/g) ?? [];
    expect(box).toHaveLength(1);
    expect(box[0]).toMatch(/<Fact label="In Terminal">\S/);
    expect(box[0]).toMatch(/<Fact label="Talks to">\S/);
  });
});
