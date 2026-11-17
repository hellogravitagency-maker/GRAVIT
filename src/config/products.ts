// GRAVIT-owned (studio-built) products. Both are in development: no store links,
// no prices, no download counts until they exist. Features are the planned scope.

export type ProductStatus = 'In development' | 'Beta' | 'Live';

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  platform: string;
  tagline: string;
  summary: string;
  visual: 'notch' | 'dock';
  features: { title: string; text: string }[];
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

export const PRODUCTS: Product[] = [
  {
    slug: 'x-notch',
    name: 'X-Notch',
    status: 'In development',
    platform: 'Windows',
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
];

export const getProduct = (slug?: string) => PRODUCTS.find((p) => p.slug === slug);
