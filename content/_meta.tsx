import {
  IconBook2,
  IconBulb,
  IconChartLine,
  IconCommand,
  IconHelpCircle,
  IconHistory,
  IconKeyboard,
  IconLayoutNavbar,
  IconLayoutNavbarExpand,
  IconRocket,
  IconRoute,
  IconSettings,
  IconSparkles,
  IconTool,
  IconVocabulary,
} from '@tabler/icons-react';
import { nav } from '@/lib/nav-helper';

// Coloured to echo the app's palette (the Tools submenu maps its entries
// to the per-tool hues). Utility pages — Settings, Keyboard Shortcuts —
// stay uncoloured so the feature pages read first.
export default {
  index: nav(IconBook2, 'Introduction', 'blue'),
  '---': { type: 'separator' },
  'getting-started': nav(IconRocket, 'Getting Started', 'orange'),
  tools: nav(IconTool, 'Tools', 'grape'),
  'menu-bar': nav(IconLayoutNavbar, 'Menu Bar', 'cyan'),
  notch: nav(IconLayoutNavbarExpand, 'Notch HUD', 'violet'),
  settings: nav(IconSettings, 'Settings'),
  'ai-assistants': nav(IconSparkles, 'AI Assistants', 'grape'),
  raycast: nav(IconCommand, 'Raycast', 'red'),
  integrations: nav(IconChartLine, 'Integrations', 'teal'),
  'keyboard-shortcuts': nav(IconKeyboard, 'Keyboard Shortcuts'),
  '----': { type: 'separator' },
  guides: nav(IconBulb, 'Guides', 'yellow'),
  glossary: nav(IconVocabulary, 'Glossary', 'lime'),
  faq: nav(IconHelpCircle, 'FAQ', 'blue'),
  'release-notes': nav(IconHistory, 'Release Notes', 'green'),
  roadmap: nav(IconRoute, 'Roadmap', 'pink'),
  // Reached from the footer's last line on every page, never from the sidebar.
  legal: { display: 'hidden', theme: { pagination: false } },
  terms: { display: 'hidden', theme: { pagination: false } },
  privacy: { display: 'hidden', theme: { pagination: false } },
};
