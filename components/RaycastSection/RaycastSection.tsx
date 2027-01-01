'use client';

import type { CSSProperties, ReactNode } from 'react';
import NextImage from 'next/image';
import {
  IconArrowRight,
  IconBell,
  IconCommand,
  IconDevices,
  IconEar,
  IconLayoutNavbar,
  IconLockOpen,
  IconSparkles,
} from '@tabler/icons-react';
import { Anchor, Button, Container, Kbd, Stack, Text, Title } from '@mantine/core';
import { GradientIcon } from '@/components/AccentCard/AccentCard';
import { Link } from '@/components/Link/Link';
import { Reveal } from '@/components/Motion/Reveal';
import classes from './RaycastSection.module.css';

/*
 * The Raycast extension, drawn as what a Raycast user recognises at a glance:
 * a launcher list with "netfox" typed in it, whose rows are the extension's
 * real commands and link to their part of /docs/raycast. Beside it the film
 * that shows them at work, tutorial 11.
 *
 * It sits after "Built for macOS" on purpose: the app is the page's subject,
 * and Raycast is one more place to ask it. Every row and every requirement
 * says only what /docs/raycast says; `RaycastSection.test.tsx` holds the
 * anchors and the requirements to that page.
 *
 * Ported from lancetta-website's section, in this site's own look: the rows'
 * icons are the feature grid's chips, in the colours that grid gives the same
 * subjects.
 */

const STORE = 'https://www.raycast.com/Undolog/netfox';

interface Row {
  title: string;
  body: ReactNode;
  icon: typeof IconBell;
  /** Drives the icon chip, as `accent` does on the feature cards. */
  accent: string;
  href: string;
}

const commands: Row[] = [
  {
    title: 'Devices',
    // The key for the eye, its name for a screen reader: the row's own name is its text.
    body: (
      <>
        Find one by any part of its name, its address or its maker.{' '}
        <Kbd size="xs" aria-hidden>
          ↵
        </Kbd>
        <span className={classes.srOnly}>Return</span> opens it in full.
      </>
    ),
    icon: IconDevices,
    accent: 'var(--mantine-color-green-5)',
    href: '/docs/raycast#devices',
  },
  {
    title: 'New Devices',
    body: 'What joined your network since you last looked, and the latest to join before that.',
    icon: IconBell,
    accent: 'var(--mantine-color-yellow-5)',
    href: '/docs/raycast#new-devices',
  },
  {
    title: 'New Devices Menu Bar',
    body: 'How many are new, in the menu bar, with their names and Netfox’s latest alerts.',
    icon: IconLayoutNavbar,
    accent: 'var(--mantine-color-teal-5)',
    href: '/docs/raycast#new-devices',
  },
  {
    title: 'Exposed Services',
    body: 'The devices at risk and why, worst first, then each open port and who answers on it.',
    icon: IconLockOpen,
    accent: 'var(--mantine-color-pink-5)',
    href: '/docs/raycast#exposed-services',
  },
  {
    title: 'This Mac’s Listeners',
    body: 'The ports your own programs listen on, and which ones another device can reach.',
    icon: IconEar,
    accent: 'var(--mantine-color-blue-5)',
    href: '/docs/raycast#this-macs-listeners',
  },
];

const ask: Row = {
  title: '@netfox',
  body: 'Ask in your own words: “Who joined my network this week?” Every tool is read-only.',
  icon: IconSparkles,
  accent: 'var(--mantine-color-grape-5)',
  href: '/docs/raycast#ask-netfox',
};

/** What /docs/raycast says it needs, all of it: the app, its switch, Raycast, and Pro for the AI. */
const needs: { title: string; body: ReactNode }[] = [
  {
    title: 'Netfox 0.64 or later',
    body: (
      <>
        Keep it open: its menu bar icon is enough, the window can stay closed.{' '}
        <Anchor component={Link} href="/download" inherit>
          Download&nbsp;it
        </Anchor>
      </>
    ),
  },
  {
    title: 'A switch, turned on',
    body: (
      <>
        In Netfox, Settings → Integrations → <strong>Allow AI assistants and Raycast</strong>. It is
        off by default. In 0.64 it is called Allow AI assistants.
      </>
    ),
  },
  {
    title: 'Raycast 2',
    body: 'It runs on macOS Tahoe with Apple silicon.',
  },
  {
    title: 'Raycast Pro, to ask @netfox',
    body: 'Raycast AI is part of Raycast Pro.',
  },
];

function LauncherRow({ row, selected }: { row: Row; selected?: boolean }) {
  return (
    <li>
      <Link
        href={row.href}
        className={classes.row}
        data-selected={selected || undefined}
        style={{ '--card-accent': row.accent } as CSSProperties}
      >
        <GradientIcon icon={row.icon} size={36} />
        <span>
          <span className={classes.rowTitle}>{row.title}</span>
          <span className={classes.rowBody}>{row.body}</span>
        </span>
        <IconArrowRight size={16} className={classes.rowGo} aria-hidden />
      </Link>
    </li>
  );
}

/** `film` is `<RaycastFilm />`, which says why the page hands it in. */
export function RaycastSection({ film }: { film: ReactNode }) {
  return (
    <Container id="raycast" size="lg" py={80} className={classes.section}>
      <Reveal variant="rise">
        <Stack align="center" gap="md" mb={48}>
          <Text size="sm" fw={700} tt="uppercase" style={{ letterSpacing: 3 }} c="orange">
            In Raycast
          </Text>
          <Title order={2} ta="center" fz={{ base: 32, sm: 42 }} fw={900}>
            Your network, from the keyboard.
          </Title>
          <Text c="dimmed" ta="center" size="lg" maw={640} mx="auto">
            What is 192.168.1.57? Who joined since yesterday? A free extension answers in Raycast,
            from what Netfox already knows about your network.
          </Text>
        </Stack>
      </Reveal>

      <div className={classes.stage}>
        {/* From its side, as the film is from the other, and not the cards' `morph`: that
            pose squashes a box this tall 200px out of view, and it came in after the film. */}
        <Reveal variant="left" className={classes.launcher}>
          {/* A picture of a search field, not a field: the lead says what it says. */}
          <div className={classes.search} aria-hidden>
            <NextImage src="/icon-64x64.png" width={22} height={22} alt="" />
            <span>netfox</span>
            <span className={classes.caret} />
            <span className={classes.searchHint}>Raycast Store · Free</span>
          </div>

          <p id="raycast-commands" className={classes.group}>
            Commands
          </p>
          <ul className={classes.rows} aria-labelledby="raycast-commands">
            {commands.map((row, i) => (
              <LauncherRow key={row.title} row={row} selected={i === 0} />
            ))}
          </ul>

          <p id="raycast-ai" className={classes.group}>
            Raycast AI
          </p>
          <ul className={classes.rows} aria-labelledby="raycast-ai">
            <LauncherRow row={ask} />
          </ul>
        </Reveal>

        <div className={classes.side}>
          <Reveal variant="right" className={classes.film}>
            {film}
          </Reveal>
          <Reveal variant="rise" delay={140} className={classes.actions}>
            <Button
              component="a"
              href={STORE}
              target="_blank"
              rel="noopener"
              radius="xl"
              size="md"
              color="orange"
              leftSection={<IconCommand size={18} />}
            >
              Install from the Raycast Store
            </Button>
            <Text c="dimmed" size="sm">
              New to Raycast?{' '}
              <Anchor
                href="https://raycast.com/?via=undolog"
                target="_blank"
                rel="sponsored noopener"
                inherit
              >
                Get Raycast
              </Anchor>{' '}
              (affiliate link)
            </Text>
          </Reveal>
        </div>
      </div>

      <Reveal variant="rise" className={classes.needs}>
        <Text c="dimmed" size="sm">
          <strong>A companion to the app, not a replacement.</strong> Without Netfox it has nothing
          to show. Here is what it needs, and{' '}
          <Anchor component={Link} href="/docs/raycast#installing-it" inherit>
            how to set it up&nbsp;→
          </Anchor>
        </Text>
        <ul className={classes.needsList}>
          {needs.map((need) => (
            <li key={need.title}>
              <strong className={classes.needTitle}>{need.title}</strong>
              <span className={classes.needBody}>{need.body}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  );
}
