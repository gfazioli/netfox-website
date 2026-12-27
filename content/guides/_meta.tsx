import {
  IconCpu,
  IconNetwork,
  IconPlugConnected,
  IconUsers,
  IconWifi,
} from '@tabler/icons-react';
import { nav } from '@/lib/nav-helper';

// One page per question somebody types when something on the network puzzles
// them. Each answers it with the Terminal command first, then with Netfox, and
// says where both stop.
export default {
  'who-is-on-my-network': nav(IconUsers, 'Who is on my network?', 'blue'),
  'what-is-this-esp-device': nav(IconCpu, 'What is ESP-8A2F?', 'grape'),
  'dev-server-reachable-from-lan': nav(IconNetwork, 'Is my dev server exposed?', 'red'),
  'wifi-channel-crowded': nav(IconWifi, 'Is my channel crowded?', 'teal'),
  'ethernet-only-1-gbps': nav(IconPlugConnected, 'Why only 1 Gb/s?', 'orange'),
};
