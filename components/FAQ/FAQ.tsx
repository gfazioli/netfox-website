'use client';

import {
  IconDeviceLaptop,
  IconGift,
  IconInfoCircle,
  IconRouter,
  IconShieldLock,
  type Icon,
} from '@tabler/icons-react';
import Link from 'next/link';
import { Accordion, Anchor, Text } from '@mantine/core';
import { discordLinkProps } from '@/components/Discord/discord';
import classes from './FAQ.module.css';

export const faqItems = [
  {
    value: 'what',
    question: 'What is Netfox?',
    answer:
      'Netfox is a native macOS app that shows you a live list of every device on your home network, with first-seen / last-seen history, alerts when something new connects, port-probe risk badges, and a view of the Wi-Fi networks around you. Six focused tools (Overview, Suggestions, Wi-Fi, Devices, Security, Optimization) share the same store, so a finding in one shows up everywhere it matters.',
  },
  {
    value: 'free',
    question: 'Is Netfox free?',
    answer: 'sponsor',
  },
  {
    value: 'macos',
    question: 'What macOS version do I need?',
    answer:
      'macOS 15.6 (Sequoia) or later. Netfox is built natively for macOS and uses system APIs available from 15.6 onward.',
  },
  {
    value: 'languages',
    question: 'Which languages does Netfox speak?',
    answer:
      "🇬🇧 English, 🇮🇹 Italian, 🇫🇷 French, 🇩🇪 German, 🇪🇸 Spanish, 🇵🇹 Portuguese, and 🇳🇱 Dutch — seven in all. Netfox follows your Mac's system language automatically; there is no in-app switcher. To use a different language, reorder your preferred languages in System Settings → General → Language & Region. Everything arrives localized: the tools, Settings, the menu bar popover and notch HUD, even the macOS permission prompts, the post-update What's New card and the Release Notes window.",
  },
  {
    value: 'how-detects',
    question: 'How does Netfox find devices?',
    answer:
      'Four discovery passes work in parallel: Bonjour/mDNS (Apple devices, AirPlay, HomeKit, printers), the system ARP cache (anything that has talked on the LAN recently), SSDP (smart-TVs, media servers, UPnP devices), and active ICMP probing for known IPs (catches devices that are alive but quiet). Results merge into one device record per physical device.',
  },
  {
    value: 'security',
    question: 'What does the Security tool actually check?',
    answer:
      'It opens a TCP connection to a curated list of well-known home-network ports (SSH, Telnet, RDP, VNC, SMB, AFP, NFS, HTTP, HTTPS, MQTT, AirPlay, Plex, MySQL, PostgreSQL, Redis, MongoDB, and a few more) on every device that responds on the LAN. Each open port is classified by risk, and the Risk Inspector explains in plain English what each finding means and what to do about it. You can also add your own custom ports to that list, or run a Full Scan over a wider range (up to all 65,535) on a single device when you want to dig deeper. No raw-socket scanning, no root access, no fingerprinting — just unprivileged TCP probes.',
  },
  {
    value: 'demo-mode',
    question: 'What is Demo Mode?',
    answer:
      'A one-keystroke privacy mask (⌘⇧D) for screenshots, screen-shares, and bug-report attachments. While Demo Mode is on, device names collapse to "Computer #1" / "Phone #2", MAC addresses lose their last three octets (vendor OUI stays), IPv6 loses everything past the first hextet, and Wi-Fi SSIDs become "Network #N". It masks what is on screen and what an AI assistant you connected can read; the underlying store is untouched, so flipping Demo Mode off restores every real value instantly.',
  },
  {
    value: 'wifi-location',
    question: 'Why does the Wi-Fi tool ask for Location permission?',
    answer:
      'For the list of networks: macOS shows their names only to apps with Location access. Netfox uses location only to read the networks around you and the access point your Mac is on; it never reads your coordinates. It does keep, on your Mac, the signal of each access point it saw, by hardware address (BSSID), for 7 days, and the access point of each room you test, until you delete that room. If you decline, a button to open Location Settings stands where the list would be, and Netfox can neither judge your channel nor tell which access point you are on. The score of your own Wi-Fi and the room test still work.',
  },
  {
    value: 'privacy',
    question: 'Does Netfox send my data anywhere?',
    answer:
      "Not what Netfox learns about your network: that stays on your Mac, with no cloud account, no telemetry and no usage analytics, unless you let an AI assistant of yours read it (off by default): the assistant then passes what it reads to its own provider. A few requests do leave your network, each carrying your IP address: the public-IP lookup and a ping to a public DNS server for the link check (both on by default, both off with Settings → Privacy → Detect public IP), Check My Connection, only when you press it (a ping to the same server, a DNS question and Apple\'s sign-in test page), the update check (with the app's version), and a sponsor picture in the About window. The privacy page lists each one.",
  },
  {
    value: 'modify',
    question: 'Does Netfox change anything on my network?',
    answer:
      'Nothing is changed, and no port scan runs unless you ask. Discovery does send traffic on your LAN on its own: SSDP and mDNS queries, a ping to each known device every five minutes, pings to your router as often, a check once a minute of each device you watch, a .local name query to each device (daily, once it has answered), and a short question to Google Cast and Amazon devices about what they are. The Devices page lists each one and how often. The Security tool, when you run it (or on the schedule you can turn on), opens short TCP connections to well-known ports and closes them: a light port scan, with no exploitation and nothing changed on the device. All of it goes only to devices on your own LAN, and the port checks verify that twice, in the UI and in the engine.',
  },
  {
    value: 'cross-network',
    question: 'Does Netfox work across VLANs / guest networks?',
    answer:
      "Only for networks the Mac is currently attached to (any interface — Wi-Fi, Ethernet, Thunderbolt bridge). Devices on an isolated guest network or a different VLAN are invisible to the Mac itself, so Netfox can't see them either — that's a router limitation, not a Netfox one.",
  },
  {
    value: 'updates',
    question: 'How do updates work?',
    answer:
      'Netfox can check for new releases in the background, every 24 hours, once you allow it: it asks you once, on its second launch. When one is available it prompts you. Builds are signed with Apple Developer ID and notarized by Apple, so the update installs without a Gatekeeper detour. You can disable the auto-check or trigger a manual one from Settings → Updates.',
  },
  {
    value: 'menubar-icon-hidden',
    question: "I can't see the Netfox icon in the menu bar",
    answer:
      "On Macs with a notch, a busy menu bar can push status icons behind the notch, where macOS simply stops showing them — Netfox included. The icon isn't gone, it's just hidden. To bring it back: hold Command and drag the menu bar icons to reorder them so Netfox sits clear of the notch; remove a few icons you don't use from System Settings → Control Center; or use a menu bar manager (such as Ice or Bartender) that tucks overflow icons into an expandable section. Picking the monochrome menu bar icon in Settings → General also helps, since it's narrower than the full-color fox.",
  },
  {
    value: 'community',
    question: 'Is there a Netfox community?',
    answer: 'community',
  },
  {
    value: 'bug',
    question: 'I found a bug. How do I report it?',
    answer: 'bug-report',
  },
  {
    value: 'feature',
    question: 'I have an idea for a new feature. Where can I suggest it?',
    answer: 'feature-request',
  },
];

/*
 * A small icon on the questions a visitor most likely came with (user,
 * 2026-09-23: on the most important ones, not on every one). Keyed by the
 * item's `value`, so the list the JSON-LD mirrors stays exactly as it is.
 */
const faqIcons: Partial<Record<string, Icon>> = {
  what: IconInfoCircle,
  free: IconGift,
  macos: IconDeviceLaptop,
  privacy: IconShieldLock,
  modify: IconRouter,
};

function faqIcon(value: string) {
  const ItemIcon = faqIcons[value];
  return (
    ItemIcon && (
      <span className={classes.icon} aria-hidden>
        <ItemIcon size={16} stroke={1.8} />
      </span>
    )
  );
}

export function FAQ() {
  return (
    // The page's card surface with a real edge, like every other card
    // (FAQ.module.css): the separated variant's own gray-0 read as a third
    // surface between the page and the cards.
    <Accordion
      variant="separated"
      radius="md"
      classNames={{ root: classes.root, item: classes.item }}
      // Mantine 9 keeps a closed panel in a React <Activity>, which renders
      // nothing on the server: the served markup carried the 15 questions and
      // not one answer, and Google left the page "Crawled - currently not
      // indexed" (2026-09-24). `display-none` renders every answer and only
      // hides it.
      keepMountedMode="display-none"
    >
      {faqItems.map((item) => (
        <Accordion.Item key={item.value} value={item.value}>
          <Accordion.Control icon={faqIcon(item.value)}>{item.question}</Accordion.Control>
          <Accordion.Panel>
            {item.answer === 'sponsor' ? (
              <Text c="dimmed" size="sm">
                Yes, Netfox is currently free. If you find it useful, consider{' '}
                <Anchor href="https://github.com/sponsors/gfazioli" size="sm">
                  sponsoring the project
                </Anchor>{' '}
                or getting the{' '}
                <Anchor component={Link} href="/goodies" prefetch={false} size="sm">
                  Netfox Goodies
                </Anchor>
                , a small paid pack of screen savers, wallpapers and emoji.
              </Text>
            ) : item.answer === 'community' ? (
              <Text c="dimmed" size="sm">
                Yes, on{' '}
                <Anchor {...discordLinkProps} size="sm">
                  Discord
                </Anchor>
                , where Netfox and its sibling apps live: get help, suggest features, vote on what
                comes next and talk directly with the maker.
              </Text>
            ) : item.answer === 'bug-report' ? (
              <Text c="dimmed" size="sm">
                Please send us a{' '}
                <Anchor href="mailto:feedback@netfox.app?subject=Netfox%20bug%20report" size="sm">
                  bug report
                </Anchor>{' '}
                by email. Include your Netfox version, macOS version, and steps to reproduce the
                issue. Screenshots are very helpful — flip Demo Mode (⌘⇧D) on first if the
                screenshot would otherwise show your real device names. Not sure it&apos;s a bug?
                Ask on{' '}
                <Anchor {...discordLinkProps} size="sm">
                  Discord
                </Anchor>{' '}
                first.
              </Text>
            ) : item.answer === 'feature-request' ? (
              <Text c="dimmed" size="sm">
                We&apos;d love to hear your ideas! Share them on{' '}
                <Anchor {...discordLinkProps} size="sm">
                  Discord
                </Anchor>
                , where other users can weigh in, or send us a{' '}
                <Anchor
                  href="mailto:feedback@netfox.app?subject=Netfox%20feature%20request"
                  size="sm"
                >
                  feature request
                </Anchor>{' '}
                by email and describe what you&apos;d like Netfox to do. The more detail you
                provide, the better we can evaluate and prioritize it.
              </Text>
            ) : (
              <Text c="dimmed" size="sm">
                {item.answer}
              </Text>
            )}
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
