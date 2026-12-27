'use client';

import {
  IconArrowRight,
  IconCpu,
  IconDeviceLaptop,
  IconRouter,
  IconServer,
} from '@tabler/icons-react';
import {
  Badge,
  Box,
  Button,
  Container,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { Link } from '@/components/Link/Link';
import { Reveal } from '@/components/Motion/Reveal';

/**
 * The same four devices twice: the line `arp -a` prints and what Netfox says
 * about it. Every right-hand side stays inside what the app does (its
 * DIRECTION.md): the maker its registry gives that MAC prefix, the name a
 * device answers to, open ports by service, the web server's own `Server`
 * header, and the Risk Inspector's titles word for word. No product names and
 * no "no login" label: the app gives neither from a scan like this one.
 *
 * The lines are `arp`'s real format, dropped zeros included (`e` for `0e`). The
 * prefixes are real assignments (eero, Espressif, Raspberry Pi); `8a:…` has the
 * locally administered bit set, which is what makes it a private address.
 */
export const comparison = [
  {
    terminal: '? (192.168.1.1) at f8:bb:bf:12:7c:e0 on en0 ifscope [ethernet]',
    icon: IconRouter,
    netfox: 'eero · Router',
    detail: 'Your gateway. It also hands out the addresses and answers DNS.',
    pill: 'Online',
    color: 'teal',
  },
  {
    terminal: '? (192.168.1.23) at 8a:3c:51:e:9d:42 on en0 ifscope [ethernet]',
    icon: IconDeviceLaptop,
    netfox: 'Annas MacBook Pro',
    detail: 'Private address: the laptop made it up, so there is no maker to look up.',
    pill: 'Online',
    color: 'teal',
  },
  {
    terminal: '? (192.168.1.40) at 24:6f:28:5b:8a:2f on en0 ifscope [ethernet]',
    icon: IconCpu,
    netfox: 'Espressif · web server on :80 · lighttpd',
    detail: 'HTTP without HTTPS: a password typed on that page crosses your network in the clear.',
    pill: 'Medium risk',
    color: 'yellow',
  },
  {
    terminal: '? (192.168.1.50) at dc:a6:32:7:41:b8 on en0 ifscope [ethernet]',
    icon: IconServer,
    netfox: 'raspberrypi · PostgreSQL on :5432',
    detail: 'PostgreSQL exposed on LAN: any device on your network can connect to that port.',
    pill: 'High risk',
    color: 'red',
  },
];

/** A pane's name: over the column on a wide screen, over each cell where the panes stack. */
function PaneLabel({ children, orange }: { children: string; orange?: boolean }) {
  return (
    <Text
      size="xs"
      tt="uppercase"
      fw={700}
      c={orange ? 'orange' : 'dimmed'}
      style={{ letterSpacing: 2 }}
    >
      {children}
    </Text>
  );
}

export function TerminalSection() {
  return (
    <Box py={80}>
      <Container size="lg">
        <Reveal variant="rise">
          <Stack align="center" gap="md" mb={48}>
            <Text size="sm" fw={700} tt="uppercase" style={{ letterSpacing: 3 }} c="orange">
              Side by side
            </Text>
            <Title order={2} ta="center" fz={{ base: 32, sm: 42 }} fw={900}>
              What Terminal prints, and what Netfox tells you
            </Title>
            <Text c="dimmed" ta="center" size="lg" maw={640} mx="auto">
              Four devices, twice. First the line your Mac prints when you type{' '}
              <Text span ff="monospace" c="gray.3">
                arp -a
              </Text>
              , then what Netfox can tell you about the same device, from its row, its ports and its
              risks.
            </Text>
          </Stack>
        </Reveal>

        <Reveal radius="var(--mantine-radius-lg)">
          <Paper
            radius="lg"
            bg="var(--nf-card)"
            style={{ overflow: 'hidden', border: '1px solid var(--nf-rule)' }}
          >
            <SimpleGrid cols={2} spacing={0} visibleFrom="md">
              <Box px="lg" py="sm" bg="var(--nf-night)">
                <PaneLabel>Terminal prints</PaneLabel>
              </Box>
              <Box px="lg" py="sm">
                <PaneLabel orange>Netfox tells you</PaneLabel>
              </Box>
            </SimpleGrid>

            <Box component="ul" m={0} p={0} style={{ listStyle: 'none' }}>
              {comparison.map((row) => (
                <SimpleGrid
                  key={row.terminal}
                  component="li"
                  cols={{ base: 1, md: 2 }}
                  spacing={0}
                  style={{ borderTop: '1px solid var(--nf-rule)' }}
                >
                  <Stack gap={6} px="lg" py="md" justify="center" bg="var(--nf-night)">
                    <Box hiddenFrom="md">
                      <PaneLabel>Terminal prints</PaneLabel>
                    </Box>
                    <Text
                      ff="monospace"
                      fz={13}
                      c="gray.5"
                      style={{ lineHeight: 1.6, overflowWrap: 'anywhere' }}
                    >
                      {row.terminal}
                    </Text>
                  </Stack>
                  <Stack gap={6} px="lg" py="md" justify="center">
                    <Box hiddenFrom="md">
                      <PaneLabel orange>Netfox tells you</PaneLabel>
                    </Box>
                    <Group gap="sm" wrap="nowrap" align="flex-start">
                      <row.icon
                        size={20}
                        color={`var(--mantine-color-${row.color}-5)`}
                        style={{ flex: 'none', marginTop: 2 }}
                        aria-hidden
                      />
                      <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                        <Group justify="space-between" gap={6}>
                          <Text fw={600} size="sm">
                            {row.netfox}
                          </Text>
                          {/* Outlined: the light variant sets amber on a pastel
                              ground, 2.7:1 where this size needs 4.5:1. */}
                          <Badge variant="outline" color={`${row.color}.4`} size="sm" radius="sm">
                            {row.pill}
                          </Badge>
                        </Group>
                        <Text size="sm" c="dimmed">
                          {row.detail}
                        </Text>
                      </Stack>
                    </Group>
                  </Stack>
                </SimpleGrid>
              ))}
            </Box>
          </Paper>
        </Reveal>

        <Stack align="center" gap="md" mt="xl">
          <Text c="dimmed" ta="center" size="sm" maw={680}>
            Names and makers come by themselves. Ports and risks come from a scan you start, and the
            web server&apos;s name from a setting that is off until you turn it on.
          </Text>
          <Button
            component={Link}
            href="/docs/guides/who-is-on-my-network"
            variant="subtle"
            color="orange"
            size="md"
            rightSection={<IconArrowRight size={18} />}
          >
            Read your own network
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
