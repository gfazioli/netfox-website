import { render, screen, within } from '@/test-utils';
import { comparison, TerminalSection } from './TerminalSection';

const ARP_LINE =
  /^\? \(192\.168\.1\.\d{1,3}\) at ((?:[\da-f]{1,2}:){5}[\da-f]{1,2}) on en0 ifscope \[ethernet\]$/;

describe('TerminalSection', () => {
  it('sets every line of arp beside what Netfox says about it', () => {
    render(<TerminalSection />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('What Terminal prints');
    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(comparison.length);
    comparison.forEach((row, index) => {
      expect(within(rows[index]).getByText(row.terminal)).toBeInTheDocument();
      expect(within(rows[index]).getByText(row.netfox)).toBeInTheDocument();
    });
  });

  it('prints lines arp could print: its format, and no pair with a leading zero', () => {
    for (const { terminal } of comparison) {
      const pairs = terminal.match(ARP_LINE)?.[1].split(':');
      expect(pairs).toHaveLength(6);
      expect(pairs?.filter((pair) => /^0./.test(pair))).toEqual([]);
    }
  });

  it('says "private address" exactly where the address is a made-up one', () => {
    for (const { terminal, detail } of comparison) {
      const first = Number.parseInt(terminal.match(ARP_LINE)?.[1].split(':')[0] ?? '', 16);
      const locallyAdministered = Math.floor(first / 2) % 2 === 1;
      expect(/private address/i.test(detail)).toBe(locallyAdministered);
    }
  });
});
