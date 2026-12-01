// GRAVIT-owned (studio-built) products. No store links, prices, or download
// counts until publicly released on a store.

export type ProductStatus = 'In development' | 'Beta' | 'Live';
export type ProductPlatformGroup = 'windows' | 'mobile';

export interface ProductScreen {
  id: string;
  label: string;
  title?: string;
  caption?: string;
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  platform: string;
  platformGroup: ProductPlatformGroup;
  version?: string;
  tagline: string;
  summary: string;
  visual: 'notch' | 'dock' | 'echo';
  stack?: string[];
  screens?: ProductScreen[];
  previewCaption?: string;
  featuresTitle?: string;
  featuresSubtitle?: string;
  features: { title: string; text: string; image?: string; imageAlt?: string }[];
  faq: { q: string; a: string }[];
}

export const WHATSAPP_NUMBER = '919390009700';
export const PHONE_DISPLAY = '+91 93900 09700';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const commonFaq = (name: string) => [
  {
    q: `Can I download ${name} today?`,
    a: `Not yet. ${name} is in development. Message us on WhatsApp and we will tell you the day it launches.`,
  },
  {
    q: 'How much will it cost?',
    a: 'Pricing is not announced yet. We will share it with everyone on the launch list first.',
  },
  {
    q: 'Who makes it?',
    a: `${name} is designed and built by GRAVIT, an independent product studio in Bengaluru, India.`,
  },
];

export const ECHO_SCREENS: ProductScreen[] = [
  {
    id: 'now-playing',
    label: 'Now Playing',
    title: 'Focused playback',
    caption: 'Lossless audio telemetry, precision scrubber, and queue.',
    src: '/assets/products/echo/now_playing.webp',
    alt: 'ECHO Now Playing screen',
  },
  {
    id: 'home',
    label: 'Home',
    title: 'Your listening shelf',
    caption: 'Daily mixes, spotlight picks, and floating mini-player.',
    src: '/assets/products/echo/home.webp',
    alt: 'ECHO Home screen',
  },
  {
    id: 'lyrics',
    label: 'Lyrics',
    title: 'Millisecond-synced lyrics',
    caption: 'Live line sweep with offset calibration.',
    src: '/assets/products/echo/lyrics.webp',
    alt: 'ECHO Synced Lyrics screen',
  },
  {
    id: 'search',
    label: 'Search',
    title: 'Instant search',
    caption: 'Fast results, mixes, and voice discovery.',
    src: '/assets/products/echo/search.webp',
    alt: 'ECHO Search screen',
  },
  {
    id: 'jam',
    label: 'Live Jam',
    title: 'Listen together',
    caption: 'Sync playback over Wi-Fi or room codes.',
    src: '/assets/products/echo/jam.webp',
    alt: 'ECHO Live Jam screen',
  },
  {
    id: 'sound-capsule',
    label: 'Capsule',
    title: 'Sound Capsule',
    caption: 'Private listening stats and top genres.',
    src: '/assets/products/echo/sound_capsule.webp',
    alt: 'ECHO Sound Capsule screen',
  },
  {
    id: 'library',
    label: 'Library',
    title: 'Cloud & local audio',
    caption: 'Playlists alongside local MP3, FLAC, and WAV.',
    src: '/assets/products/echo/library.webp',
    alt: 'ECHO Library screen',
  },
  {
    id: 'light-mode',
    label: 'Light',
    title: 'AMOLED & Light themes',
    caption: '12 palettes and 5 launcher icon styles.',
    src: '/assets/products/echo/light_mode.webp',
    alt: 'ECHO Light Mode screen',
  },
];

export const ECHO_RELEASE_HIGHLIGHTS = [
  'App Links & fast Taste Blend / playlist slug sharing with instant deep-link resolution',
  'Polished Onboarding, Search, Identify Song, Sound Capsule, Library, and Profile shortcut sheets',
  'Improved artist image caching and resolution across search and onboarding',
  'Optional listening telemetry with a dedicated Privacy toggle in Settings',
  'Trimmed unused font assets for a lighter, faster app install (v2.6.6)',
];

export const PRODUCTS: Product[] = [
  {
    slug: 'x-notch',
    name: 'X-Notch',
    status: 'In development',
    platform: 'Windows',
    platformGroup: 'windows',
    tagline: 'A Dynamic Island for your Windows PC.',
    summary:
      'A small pill at the top of your screen that shows what is playing, what just arrived and what you copied. Point at it to open it. Leave it, and it gets out of the way.',
    visual: 'notch',
    features: [
      { title: 'Music from any app', text: 'See the song and play, pause or skip without switching windows.' },
      { title: 'Notifications at a glance', text: 'New messages slide into the island instead of covering your work.' },
      { title: 'Clipboard history', text: 'Everything you copied, one hover away. Paste anything again.' },
      { title: 'File shelf', text: 'Drop files on the island to hold them while you move between folders.' },
      { title: 'Quick controls', text: 'Volume, brightness and Wi-Fi without opening Settings.' },
      { title: 'One mute key', text: 'Mute your mic in any call app with the same shortcut.' },
    ],
    faq: [
      ...commonFaq('X-Notch'),
      { q: 'Does my screen need a notch?', a: 'No. The island sits at the top centre of any display.' },
    ],
  },
  {
    slug: 'x-dock',
    name: 'X-Dock',
    status: 'In development',
    platform: 'Windows',
    platformGroup: 'windows',
    tagline: 'A cleaner dock for Windows.',
    summary:
      'Your favourite apps in one calm row at the bottom of the screen. Open, switch and launch with one click, and hide it when you need the space.',
    visual: 'dock',
    features: [
      { title: 'Pinned and running apps', text: 'Pin what you use. A small dot shows what is open.' },
      { title: 'Smooth magnification', text: 'Icons grow under your pointer so small targets are easy to hit.' },
      { title: 'Auto-hide', text: 'The dock steps aside for full-screen work and returns when you need it.' },
      { title: 'Folder stacks', text: 'Downloads and Documents open as a neat stack right from the dock.' },
      { title: 'Light, dark and glass', text: 'Match your wallpaper with a few clean themes.' },
      { title: 'Every monitor', text: 'Choose which display gets the dock, or give each one its own.' },
    ],
    faq: [
      ...commonFaq('X-Dock'),
      { q: 'Does it replace the Windows taskbar?', a: 'You choose. Use X-Dock next to the taskbar, or hide the taskbar and use only the dock.' },
    ],
  },
  {
    slug: 'echo',
    name: 'ECHO',
    status: 'Beta',
    platform: 'Android',
    platformGroup: 'mobile',
    version: 'v2.6.6',
    tagline: 'Feel the sound. Music engineered for Android.',
    summary: '',
    visual: 'echo',
    stack: ['Kotlin', 'Jetpack Compose', 'Media3', 'Android 8.0+'],
    screens: ECHO_SCREENS,
    previewCaption: 'Screenshots from v2.6.2 · Current APK is v2.6.6.',
    featuresTitle: 'Main features',
    featuresSubtitle: 'Everything for music. Nothing in your way.',
    features: [
      {
        title: 'Media3 & offline cache',
        text: '250 MB audio cache for instant repeat plays.',
        image: '/assets/products/echo/now_playing.webp',
        imageAlt: 'ECHO Now Playing screen with AAC 324k audio quality indicator',
      },
      {
        title: 'Live Jam',
        text: 'Listen in sync over Wi-Fi or room codes.',
        image: '/assets/products/echo/jam_live.webp',
        imageAlt: 'ECHO Live Jam synced room with video playback and shared queue',
      },
      {
        title: 'Synced lyrics',
        text: 'Millisecond sweep with timing offset control.',
        image: '/assets/products/echo/lyrics_options.webp',
        imageAlt: 'ECHO Lyrics controls including Translate, Text size, and Sync timing',
      },
      {
        title: 'AutoEQ & tuning',
        text: 'Tempo, pitch, crossfade, and 2,500+ headphone profiles.',
        image: '/assets/products/echo/profile_sheet.webp',
        imageAlt: 'ECHO quick controls for playback, sleep timer, and Sound Capsule',
      },
      {
        title: 'Sound Capsule',
        text: 'Top genres, artists, and song identification.',
        image: '/assets/products/echo/sound_capsule.webp',
        imageAlt: 'ECHO Sound Capsule showing plays, listening time, top genres, and artists',
      },
      {
        title: 'Built-in auto-updates',
        text: 'New versions update right inside the app.',
        image: '/assets/products/echo/settings.webp',
        imageAlt: 'ECHO Settings screen with Downloads & Storage and About, Backup & Updates',
      },
    ],
    faq: [
      {
        q: 'How do I install ECHO?',
        a: 'Tap Download APK, open the file on Android, and allow installs from your browser.',
      },
      {
        q: 'How do updates work?',
        a: 'ECHO checks for new releases automatically and updates inside the app.',
      },
      {
        q: 'Which Android versions work?',
        a: 'Android 8.0 Oreo through Android 15.',
      },
      {
        q: 'Does it play local files?',
        a: 'Yes — MP3, FLAC, and WAV files stored on your device.',
      },
    ],
  },
];

export const WINDOWS_PRODUCTS = PRODUCTS.filter((p) => p.platformGroup === 'windows');
export const MOBILE_PRODUCTS = PRODUCTS.filter((p) => p.platformGroup === 'mobile');

export const getProduct = (slug?: string) => PRODUCTS.find((p) => p.slug === slug);
