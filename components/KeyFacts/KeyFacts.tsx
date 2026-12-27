import type { ReactNode } from 'react';
import { Box, Paper, Text } from '@mantine/core';

/**
 * The box at the top of each tool's page: what the tool shows, the Terminal
 * command that gets closest to it, and what it talks to. The last one is the
 * privacy promise put where a reader sees it, so a line here is a claim about
 * the app: check it against the app's source, and change it with the app.
 *
 * Used in MDX without an import, one `Fact` a line, so the text keeps its
 * Markdown (code, links):
 *
 * <KeyFacts>
 *   <Fact label="In Terminal">`arp -a`</Fact>
 * </KeyFacts>
 *
 * No CSS module, on purpose: a stylesheet reached through `mdx-components` can
 * put one more render-blocking request on every page of the site. The label
 * keeps its width and the text wraps under it where the column is narrow, with
 * no media query.
 */
export function KeyFacts({ children }: { children: ReactNode }) {
  return (
    <Paper
      component="section"
      aria-labelledby="key-facts"
      radius="md"
      px="lg"
      pt="md"
      pb="xs"
      my="lg"
      bg="var(--nf-card)"
      style={{ border: '1px solid var(--nf-rule)' }}
    >
      <Text
        id="key-facts"
        size="xs"
        fw={700}
        tt="uppercase"
        c="orange"
        style={{ letterSpacing: 2 }}
      >
        Key facts
      </Text>
      <Box component="dl" m={0} mt={4}>
        {children}
      </Box>
    </Paper>
  );
}

export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box
      py="xs"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: 'var(--mantine-spacing-md)',
        borderTop: '1px solid var(--nf-rule)',
      }}
    >
      <Text component="dt" size="sm" fw={600} style={{ flex: '0 0 6.5rem', lineHeight: 1.6 }}>
        {label}
      </Text>
      <Text
        component="dd"
        size="sm"
        m={0}
        style={{ flex: '1 1 16rem', minWidth: 0, lineHeight: 1.6, overflowWrap: 'anywhere' }}
      >
        {children}
      </Text>
    </Box>
  );
}
