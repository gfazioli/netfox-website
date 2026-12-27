import {
  IconBulb,
  IconDevices,
  IconFileAnalytics,
  IconGauge,
  IconLayoutDashboard,
  IconShieldLock,
  IconWifi,
} from '@tabler/icons-react';
import { nav } from '@/lib/nav-helper';

// Tinted to the app's per-tool gradient palette (SectionTheme):
// violet Overview, amber Suggestions, teal Wi-Fi, blue Devices, red Security, green
// Optimization — so the docs sidebar echoes the app's colour language.
// Network Reports, a window of its own rather than a tool, takes the
// indigo of its row in the app's Settings → Alerts.
export default {
  overview: nav(IconLayoutDashboard, 'Overview', 'violet'),
  suggestions: nav(IconBulb, 'Suggestions', 'yellow'),
  wifi: nav(IconWifi, 'Wi-Fi', 'teal'),
  devices: nav(IconDevices, 'Devices', 'blue'),
  security: nav(IconShieldLock, 'Security', 'red'),
  optimization: nav(IconGauge, 'Optimization', 'green'),
  reports: nav(IconFileAnalytics, 'Network Reports', 'indigo'),
};
