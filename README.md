<p align="center">
  <img src="public/icon-512x512.png" alt="Netfox" width="160" height="160" />
</p>

<h1 align="center">Netfox</h1>

<p align="center">
  <strong>A native macOS network monitor — devices, history, alerts.</strong><br/>
  Every connected device, every Wi-Fi neighbour, every risk worth knowing about, at a glance.
</p>

<p align="center">
  <a href="https://github.com/gfazioli/netfox-website/releases/latest"><img src="https://img.shields.io/github/v/release/gfazioli/netfox-website?label=Download&color=orange" alt="Latest Release" /></a>
  <a href="https://www.apple.com/macos/"><img src="https://img.shields.io/badge/macOS-15%2B-blue" alt="macOS 15+" /></a>
  <a href="NOTICE.md"><img src="https://img.shields.io/badge/website%20code-MIT-green" alt="Website code: MIT License" /></a>
</p>

<p align="center">
  <a href="https://netfox.app">Website</a>
  ·
  <a href="https://netfox.app/docs/getting-started">Documentation</a>
  ·
  <a href="https://github.com/gfazioli/netfox-website/releases/latest">Download</a>
</p>

<p align="center">
  <img src="public/screenshot-overview.png" alt="Netfox Overview" width="820" />
</p>

<div align="center">
  <p><img src="https://raw.githubusercontent.com/gfazioli/gfazioli/master/glancecard/netfox-website.svg" width="880" alt="netfox-website at a glance, refreshed daily: commits, releases, stars, issues and pull requests, a year of commit activity, the weekly rhythm, languages, latest commits and releases, contributors" /><br>
  <sub>Made with <a href="https://github.com/gfazioli/glancecard">glancecard</a> · refreshed daily</sub></p>
</div>

## What is Netfox?

Netfox is a native macOS app that gives you a live, honest view of who's on your network. Instead of a vendor router app or a stale ARP table, you get six focused tools sharing the same store — a finding in one shows up everywhere it matters.

- **Live device list** — every machine on your network, with hostname, MAC, IPv4/IPv6, vendor, and online state
- **Multi-source discovery** — Bonjour/mDNS, the system ARP cache, SSDP and active ICMP probing run in parallel. Apple devices, smart-TVs, dumb IoT, quiet hosts — all in the same list
- **Per-device history** — first seen, last seen, every transition (online ↔ offline, IPv4 learned/changed, hostname changed, vendor learned) on a timeline that survives across launches
- **Security checks** — one-click *Scan All Devices* probes every reachable host against a curated home-network port set (SSH, Telnet, RDP, VNC, SMB, HTTP, MQTT, MySQL/PostgreSQL/Redis, …) and shows risk badges per device. The Risk Inspector explains each finding in plain English
- **Wi-Fi diagnostics** — every wireless network your Mac can see, with live signal-strength history, channel, band, and security mode. Cross-link to "devices on this network" when the selected row is the AP you're connected to. A score for this Mac's own Wi-Fi over the last 24 hours, the reasons it lost points, and a test for each room
- **Eight kinds of alert** — new device, returning after long absence, risky arrival, port-state change, new service, a server left running on this Mac, a VPN that drops, a watched device that goes offline. In-app inbox plus native macOS notifications, with a persistent log of everything that ever fired
- **Public IP + VPN awareness** — shows your network's outward face on the Overview, with a live chip when the connection is being tunnelled
- **Tagging** — right-click any device to give it a custom name and icon. Useful for the cryptic vendor-name rows ("Espressif Inc.") that mean nothing without context
- **Demo Mode** — one-keystroke (⌘⇧D) privacy mask for screenshots and screen-shares: device names collapse to `Computer #1`, MACs lose the last three octets, IPv6 loses everything past the first hextet, Wi-Fi SSIDs become `Network #N`
- **Native macOS UI** — SwiftUI throughout, modern look, follows system appearance
- **No account, no cloud, no telemetry** — every observation lives on your Mac
- **Universal binary** — runs on Apple Silicon and Intel Macs
- **Auto-updates** — built in, signed

## Download

[**→ Download the latest version**](https://github.com/gfazioli/netfox-website/releases/latest)

After downloading, open the DMG and drag Netfox into your Applications folder. Launch it normally — the app is signed with Apple Developer ID and notarized by Apple, so Gatekeeper accepts it on first open.

## Requirements

- macOS 15 (Sequoia) or later
- A local network — Wi-Fi, Ethernet, or anything macOS reports as an interface with a subnet
- Location permission, for the list of networks in the Wi-Fi tool and the verdict on your channel (macOS keeps network names behind it). The score of your own Wi-Fi and the room test work without it; data never leaves your Mac.

## Documentation

Full documentation, screenshots, FAQ and roadmap at **[netfox.app](https://netfox.app)**.

## About this repository

This repo hosts the **marketing site** and **release downloads** for Netfox. The app source lives in a separate repository.

The site is built with [Next.js 16](https://nextjs.org/) and [Mantine 9](https://mantine.dev/), on the docs engine of [next-app-mantine-docs-template](https://github.com/gfazioli/next-app-mantine-docs-template).

### Local development

```bash
yarn install
yarn dev
```

Then visit [http://localhost:3000](http://localhost:3000).

## License

The website's source code is released under the [MIT License](LICENSE). The Netfox app published in [Releases](https://github.com/gfazioli/netfox-website/releases) is not open source: it is free to use under its [Terms of Use](https://netfox.app/docs/terms). What the licence covers, brand assets and third-party notices: [NOTICE.md](NOTICE.md).
