// Real screenshots & walkthrough videos captured from the live sites / concept demos
// (public/assets/mockups & public/assets/work/videos).

export interface Showcase {
  slug: string;
  name: string;
  kind: 'Live client site' | 'Concept demo';
  href: string;
  external: boolean;
  desktopVideo?: string;
  mobileVideo?: string;
  desktopPoster?: string;
  hasAudio?: boolean;
}

export const SHOWCASE: Showcase[] = [
  {
    slug: 'little-stars',
    name: 'Little Stars Academy',
    kind: 'Live client site',
    href: 'https://little-stars-academy.pages.dev/',
    external: true,
    desktopVideo: '/assets/work/videos/little-stars-showcase.mp4',
    desktopPoster: '/assets/work/little-stars/poster.webp',
    hasAudio: true,
  },
  {
    slug: 'ssv-school',
    name: 'SSV School',
    kind: 'Live client site',
    href: 'https://ssvemhs.pages.dev/',
    external: true,
    desktopVideo: '/assets/work/videos/ssvemhs-showcase.mp4',
    desktopPoster: '/assets/work/ssvemhs/poster.webp',
    hasAudio: false,
  },
  {
    slug: 'wonderkids',
    name: 'Wonderkids Academy',
    kind: 'Live client site',
    href: 'https://wonderkids-67h.pages.dev/',
    external: true,
    desktopVideo: '/assets/work/videos/wonderkids-desktop-loop.mp4',
    mobileVideo: '/assets/work/videos/wonderkids-mobile-loop.mp4',
    desktopPoster: '/assets/work/wonderkids/hero.webp',
    hasAudio: false,
  },
  { slug: 'velora', name: 'VÉLORA Resort', kind: 'Concept demo', href: '/concepts/hotel', external: false },
  { slug: 'utsha', name: 'UTSHA Fashion', kind: 'Concept demo', href: '/concepts/retail-ecommerce', external: false },
  { slug: 'realestate', name: 'AURA Estates', kind: 'Concept demo', href: '/concepts/real-estate', external: false },
  { slug: 'saas', name: 'STRATA Analytics', kind: 'Concept demo', href: '/concepts/saas-dashboard', external: false },
];

export const shot = (slug: string, device: 'phone' | 'desktop') => `/assets/mockups/${slug}-${device}.webp`;

// Concept-demo photography (resized 400w). Decorative use approved by GRAVIT.
export const INDUSTRY_PHOTOS = [
  { label: 'Hospitality', img: '/assets/concepts/hotel/royal_cliff_villa-400w.webp', to: '/concepts/hotel' },
  { label: 'Fashion', img: '/assets/concepts/retail/sculptural_blazer-400w.webp', to: '/concepts/retail-ecommerce' },
  { label: 'Furniture', img: '/assets/concepts/furniture/linen_sofa-400w.webp', to: '/concepts/furniture' },
  { label: 'Real estate', img: '/assets/concepts/realestate/tribeca_penthouse-400w.webp', to: '/concepts/real-estate' },
  { label: 'Healthcare', img: '/assets/concepts/healthcare/dr_sarah_lin-400w.webp', to: '/concepts/healthcare' },
  { label: 'Restaurants', img: '/assets/concepts/hotel/michelin_dining-400w.webp', to: '/concepts/hotel' },
];

// Portfolio slug / concept route → screenshot slug
export const CLIENT_SHOT: Record<string, string> = { 'little-stars': 'little-stars', ssvemhs: 'ssv-school', wonderkids: 'wonderkids' };
export const CONCEPT_SHOT: Record<string, string> = {
  '/concepts/real-estate': 'realestate',
  '/concepts/healthcare': 'healthcare',
  '/concepts/hotel': 'velora',
  '/concepts/furniture': 'furniture',
  '/concepts/retail-ecommerce': 'utsha',
  '/concepts/saas-dashboard': 'saas',
};
