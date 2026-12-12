import { useRef, useState } from 'react';
import {
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Download,
  IdCard,
  LayoutGrid,
  Smartphone,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  ABOUT_TAGS,
  APP_CONFIG,
  APP_FOOTER_LOGO_URL,
  APP_HEADER_ICON_URL,
  APP_LOGO_URL,
  INSTALL_STEPS,
  KEY_FEATURES,
  SCREENSHOTS,
  type FeatureIconName,
} from './data/appData';
import { ScreenshotModal } from './components/ScreenshotModal';
import { InfoModal } from './components/InfoModal';

function FeatureIcon({ name }: { name: FeatureIconName }) {
  switch (name) {
    case 'user-plus':
      return <UserPlus className="w-5 h-5" aria-hidden="true" />;
    case 'users':
      return <Users className="w-5 h-5" aria-hidden="true" />;
    case 'calendar-clock':
      return <CalendarClock className="w-5 h-5" aria-hidden="true" />;
    case 'trophy':
      return <Trophy className="w-5 h-5" aria-hidden="true" />;
    case 'layout-grid':
      return <LayoutGrid className="w-5 h-5" aria-hidden="true" />;
    case 'id-card':
      return <IdCard className="w-5 h-5" aria-hidden="true" />;
  }
}

export function App() {
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState<number | null>(null);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = galleryRef.current;
    if (!el) return;
    const distance = Math.max(240, Math.round(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Top Storefront Bar */}
      <header className="border-b border-light-outline-variant bg-light-surface sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <img
              src={APP_HEADER_ICON_URL}
              alt="SADHA'S official logo"
              className="w-8 h-8 rounded object-contain bg-light-surface border border-light-outline-variant p-0.5 shrink-0"
            />
            <span className="font-title text-title-lg text-light-on-surface">
              {APP_CONFIG.brandName}
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-blue-tint text-light-primary border border-sky-accent font-label text-label-md">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>Android App</span>
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-page-margin md:px-gutter-lg py-gutter-lg md:py-section flex flex-col gap-gutter-xl">
        {/* 1. Application Header & 2. Download Button */}
        <section
          aria-labelledby="app-title"
          className="flex flex-col gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-lg">
            {/* App Identity */}
            <div className="flex items-start gap-gutter-md md:gap-gutter-lg">
              <img
                src={APP_LOGO_URL}
                alt="SADHA'S official app icon"
                className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-contain bg-light-surface border border-light-outline-variant p-1.5 shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h1
                  id="app-title"
                  className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface"
                >
                  {APP_CONFIG.name}
                </h1>
                <p className="font-title text-title-md text-light-primary">
                  {APP_CONFIG.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
                  <span className="inline-flex items-center px-gutter-md py-1 rounded-full bg-light-blue-tint text-light-primary border border-sky-accent font-label text-label-md">
                    <span>{APP_CONFIG.category}</span>
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {APP_CONFIG.distributionLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Download Action */}
            <div className="flex flex-col items-stretch md:items-end gap-gutter-sm w-full md:w-auto">
              <a
                id="download-apk-btn"
                href={APP_CONFIG.apkDownloadUrl}
                download={APP_CONFIG.apkFileName}
                className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm bg-light-tertiary hover:bg-light-tertiary-container text-light-on-tertiary px-gutter-xl py-3 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>Download APK</span>
              </a>
            </div>
          </div>

          {/* Factual Application Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md">
            <div className="flex flex-col gap-gutter-xs sm:border-r sm:border-light-outline-variant sm:pr-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Version
              </span>
              <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                {APP_CONFIG.version}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs sm:border-r sm:border-light-outline-variant sm:pr-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                APK Size
              </span>
              <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                {APP_CONFIG.apkSize}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs sm:border-r sm:border-light-outline-variant sm:pr-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Compatibility
              </span>
              <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                {APP_CONFIG.androidCompatibility}
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Distribution
              </span>
              <span className="font-label text-label-md text-light-primary">
                {APP_CONFIG.distribution}
              </span>
            </div>
          </div>
        </section>

        {/* 3. Application Screenshots */}
        <section aria-labelledby="screenshots-heading" className="flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-xs">
            <h2
              id="screenshots-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Application screenshots
            </h2>
            {SCREENSHOTS.length > 0 && (
              <div className="flex items-center justify-between sm:justify-end gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Tap any screenshot to view fullscreen
                </span>
                <div className="hidden md:flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={() => scrollGallery('left')}
                    aria-label="Scroll screenshots left"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-blue-tint transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollGallery('right')}
                    aria-label="Scroll screenshots right"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface border border-light-outline-variant text-light-on-surface hover:bg-light-blue-tint transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {SCREENSHOTS.length > 0 ? (
            <div
              ref={galleryRef}
              id="screenshot-gallery"
              className="flex items-stretch gap-gutter-md overflow-x-auto pb-gutter-sm snap-x snap-mandatory scroll-smooth"
              role="list"
            >
              {SCREENSHOTS.map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  role="listitem"
                  onClick={() => setActiveScreenshotIndex(idx)}
                  className="shrink-0 w-44 sm:w-52 snap-start bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-sm hover:border-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  aria-label={shot.ariaLabel}
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={477}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[477/1024] object-contain block"
                  />
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Official SADHA&apos;S screenshots are not yet available.
              </p>
            </div>
          )}
        </section>

        {/* 4. About This App */}
        <section
          aria-labelledby="about-heading"
          className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
        >
          <div className="flex items-center gap-gutter-sm">
            <h2
              id="about-heading"
              className="font-headline text-headline-md text-light-on-surface"
            >
              About this app
            </h2>
          </div>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            SADHA&apos;S is a dedicated sports tournament management application designed to
            simplify player registration, team management, match scheduling, tournament
            updates, and results.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {ABOUT_TAGS.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-gutter-md py-1 rounded-full bg-light-surface-container text-light-on-surface-variant border border-light-outline-variant font-label text-label-md"
              >
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </section>

        {/* 5. Key Features */}
        <section
          aria-labelledby="features-heading"
          className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
        >
          <h2
            id="features-heading"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Key features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
            {KEY_FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md h-full"
              >
                <div className="w-10 h-10 rounded-full bg-light-blue-tint text-light-primary flex items-center justify-center shrink-0">
                  <FeatureIcon name={feature.icon} />
                </div>
                <span className="font-title text-title-md text-light-on-surface">
                  {feature.title}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Installation Instructions */}
        <section
          aria-labelledby="install-heading"
          className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant"
        >
          <h2
            id="install-heading"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Installation instructions
          </h2>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
            {INSTALL_STEPS.map((step, idx) => (
              <li
                key={step}
                className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full"
              >
                <span className="w-7 h-7 rounded-full bg-light-blue-tint text-light-primary font-label text-label-md inline-flex items-center justify-center tabular-nums">
                  {idx + 1}
                </span>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-lg py-gutter-xl flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <img
              src={APP_FOOTER_LOGO_URL}
              alt="SADHA'S official logo"
              className="w-7 h-7 rounded object-contain bg-light-surface border border-light-outline-variant p-0.5 shrink-0"
            />
            <span className="font-title text-title-md text-light-on-surface">
              {APP_CONFIG.brandName}
            </span>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => setIsPrivacyOpen(true)}
              className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span>Privacy Policy</span>
            </button>
            <button
              type="button"
              onClick={() => setIsSupportOpen(true)}
              className="font-label text-label-lg text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span>Contact Support</span>
            </button>
          </nav>

          <p className="font-body text-body-md text-light-on-surface-variant">
            {APP_CONFIG.copyright}
          </p>
        </div>
      </footer>

      {SCREENSHOTS.length > 0 && (
        <ScreenshotModal
          screenshots={SCREENSHOTS}
          activeIndex={activeScreenshotIndex}
          onClose={() => setActiveScreenshotIndex(null)}
          onChangeIndex={setActiveScreenshotIndex}
        />
      )}

      <InfoModal
        id="privacy-modal"
        titleId="privacy-modal-title"
        title="Privacy Policy"
        open={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      >
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          SADHA&apos;S collects only the tournament, player, and team details voluntarily
          submitted by organizers and participants to manage match schedules and results.
        </p>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          This download page does not require an account, does not track personal browsing
          activity, and serves the official Android APK package directly.
        </p>
      </InfoModal>

      <InfoModal
        id="support-modal"
        titleId="support-modal-title"
        title="Contact Support"
        open={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      >
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          For installation help, tournament organizer inquiries, or APK verification
          support, reach the SADHA&apos;S support team at:
        </p>
        <p className="font-label text-label-sm text-light-primary bg-light-blue-tint px-gutter-md py-gutter-sm rounded border border-sky-accent">
          {APP_CONFIG.supportEmail}
        </p>
      </InfoModal>
    </>
  );
}

export default App;
