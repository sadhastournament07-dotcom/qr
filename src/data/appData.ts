export interface ScreenshotItem {
  src: string;
  alt: string;
  ariaLabel: string;
}

export type FeatureIconName =
  | 'user-plus'
  | 'users'
  | 'calendar-clock'
  | 'trophy'
  | 'layout-grid'
  | 'id-card';

export interface FeatureItem {
  icon: FeatureIconName;
  title: string;
}

export const APP_CONFIG = {
  brandName: "SADHA'S",
  name: "SADHA'S",
  subtitle: 'Sports Tournament Management',
  category: 'Sports',
  distributionLabel: 'Direct APK Download',
  apkDownloadUrl:
    'https://github.com/sadhastournament07-dotcom/qr/releases/download/v1.0.1/sadhas-player.apk',
  apkFileName: 'sadhas-player.apk',
  version: '1.0.1',
  apkSize: '69.23 MB',
  androidCompatibility: 'Android 8.0+',
  distribution: 'Direct APK',
  supportEmail: 'support@sadhas.app',
  copyright: "Copyright © 2026 SADHA'S. All rights reserved.",
} as const;

export const APP_HEADER_ICON_URL = '/assets/logo.png';

export const APP_LOGO_URL = '/assets/icon.png';

export const APP_FOOTER_LOGO_URL = '/assets/logo.png';

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    src: '/screenshots/01-home-dashboard.jpg',
    alt: "SADHA'S mobile app home dashboard showing Open Tournament, Teams, Schedule, and My Profile navigation cards",
    ariaLabel: "View SADHA'S home dashboard screenshot",
  },
  {
    src: '/screenshots/02-open-tournament-categories.jpg',
    alt: "SADHA'S Open Tournament category selection screen displaying Union, District, In College, In School, and General tiers",
    ariaLabel: "View SADHA'S open tournament categories screenshot",
  },
  {
    src: '/screenshots/03-teams-event-mode.jpg',
    alt: "SADHA'S Teams screen showing Individual Solo Circuit and Team Squad Roster event mode options",
    ariaLabel: "View SADHA'S teams event mode screenshot",
  },
  {
    src: '/screenshots/04-match-schedule-calendar.jpg',
    alt: "SADHA'S Schedule screen showing the monthly match calendar and daily match listing",
    ariaLabel: "View SADHA'S match schedule calendar screenshot",
  },
];

export const ABOUT_TAGS = ['Sports', 'Tournament Management', 'Android'] as const;

export const KEY_FEATURES: FeatureItem[] = [
  { icon: 'user-plus', title: 'Individual player registration' },
  { icon: 'users', title: 'Team registration and management' },
  { icon: 'calendar-clock', title: 'Match schedules and timetables' },
  { icon: 'trophy', title: 'Tournament results' },
  { icon: 'layout-grid', title: 'Multiple sports categories' },
  { icon: 'id-card', title: 'Player and team profiles' },
];

export const INSTALL_STEPS: string[] = [
  'Download the APK file.',
  'Open the downloaded file.',
  'Allow installation from the selected source if required.',
  "Install and launch SADHA'S.",
];
