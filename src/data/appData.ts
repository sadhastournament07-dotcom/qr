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
  brandName: "Sadha's",
  name: "SADHA'S Player",
  subtitle: 'Sports Tournament Management',
  category: 'Sports',
  distributionLabel: 'Direct APK Download',
  apkDownloadUrl:
    'https://github.com/sadhastournament07-dotcom/qr/releases/download/v1.0.0/sadhas-player.apk',
  apkFileName: 'sadhas-player.apk',
  version: '1.0.0',
  apkSize: '72.59 MB',
  androidCompatibility: 'Android 8.0+',
  distribution: 'Direct APK',
  supportEmail: 'support@sadhas.app',
  copyright: "Copyright © 2026 Sadha's. All rights reserved.",
} as const;

export const APP_HEADER_ICON_URL = '/assets/logo.png';

export const APP_LOGO_URL = '/assets/icon.png';

export const APP_FOOTER_LOGO_URL = '/assets/logo.png';

export const SCREENSHOTS: ScreenshotItem[] = [];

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
  "Install and launch SADHA'S Player.",
];
