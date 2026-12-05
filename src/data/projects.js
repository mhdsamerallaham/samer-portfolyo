/**
 * samer.life — Single Source of Truth for Live Reference Projects (Bölüm 10)
 *
 * Rules:
 * - Only verified platforms are populated; unverified ones stay empty ("").
 * - Only local WebP/WebM assets under /public/projects/<slug>/ (zero remote URLs / iframes).
 * - Copy lives in src/locales/{tr,en,ar}.json under `projects_showcase.items.<slug>`.
 * - Never add unverified percentage/conversion claims here.
 */

export const PROJECT_GROUPS = [
  { id: 'restaurant-coffee' },
  { id: 'hospitality' },
  { id: 'fashion-ecommerce' },
  { id: 'brand-software' },
];

export const PROJECTS = [
  {
    slug: 'taam-club',
    name: 'TAAM Club',
    url: 'https://www.taamclub.com/',
    group: 'restaurant-coffee',
    platform: '',
    brandColor: '#002664',
    accentColor: '#3B74D4', // High-visibility ambient halo derived from #002664 on obsidian
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/taam-club/desktop-hero.webp',
      desktopFull: '/projects/taam-club/desktop-full.webp',
      mobileHero: '/projects/taam-club/mobile-hero.webp',
      previewWebm: '/projects/taam-club/preview.webm',
    },
  },
  {
    slug: 'aio-coffee',
    name: 'AIO Coffee',
    url: 'https://www.aiocoffee.com/tr',
    group: 'restaurant-coffee',
    platform: '',
    brandColor: '#4A1525',
    accentColor: '#A63A5B',
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/aio-coffee/desktop-hero.webp',
      desktopFull: '/projects/aio-coffee/desktop-full.webp',
      mobileHero: '/projects/aio-coffee/mobile-hero.webp',
      previewWebm: '/projects/aio-coffee/preview.webm',
    },
  },
  {
    slug: 'aio-toptan',
    name: 'AIO Toptan',
    url: 'https://aio-toptan.vercel.app/',
    group: 'restaurant-coffee',
    platform: '',
    brandColor: '#5E142B',
    accentColor: '#BA3C62',
    colorSource: 'verified',
    languages: ['TR'],
    media: {
      desktopHero: '/projects/aio-toptan/desktop-hero.webp',
      desktopFull: '/projects/aio-toptan/desktop-full.webp',
      mobileHero: '/projects/aio-toptan/mobile-hero.webp',
      previewWebm: '/projects/aio-toptan/preview.webm',
    },
  },
  {
    slug: 'nourla',
    name: 'Nourla Boutique Hotel',
    url: 'https://www.nourla.com.tr/',
    group: 'hospitality',
    platform: '',
    brandColor: '#6F7255',
    accentColor: '#989C75',
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/nourla/desktop-hero.webp',
      desktopFull: '/projects/nourla/desktop-full.webp',
      mobileHero: '/projects/nourla/mobile-hero.webp',
      previewWebm: '/projects/nourla/preview.webm',
    },
  },
  {
    slug: 'minel-ask',
    name: 'Minel Aşk',
    url: 'https://minelask.com.tr/',
    group: 'fashion-ecommerce',
    platform: 'Shopify',
    brandColor: '#4A1014',
    accentColor: '#A8424A',
    colorSource: 'extracted',
    languages: ['TR'],
    media: {
      desktopHero: '/projects/minel-ask/desktop-hero.webp',
      desktopFull: '/projects/minel-ask/desktop-full.webp',
      mobileHero: '/projects/minel-ask/mobile-hero.webp',
      previewWebm: '/projects/minel-ask/preview.webm',
    },
  },
  {
    slug: 'shesea',
    name: 'Shesea',
    url: 'https://shesea.com.tr/',
    group: 'fashion-ecommerce',
    platform: 'İKAS',
    brandColor: '#725E4E',
    accentColor: '#A68C76',
    colorSource: 'extracted',
    languages: ['TR'],
    media: {
      desktopHero: '/projects/shesea/desktop-hero.webp',
      desktopFull: '/projects/shesea/desktop-full.webp',
      mobileHero: '/projects/shesea/mobile-hero.webp',
      previewWebm: '/projects/shesea/preview.webm',
    },
  },
  {
    slug: 'guzide-mertcan',
    name: 'Güzide Mertcan',
    url: 'https://g-zide-mercan.vercel.app/',
    group: 'brand-software',
    platform: '',
    brandColor: '#45373A',
    accentColor: '#9B7D83',
    colorSource: 'extracted',
    needsRecapture: true, // Placeholder text detected on live page; flagged for re-capture
    languages: ['TR'],
    media: {
      desktopHero: '/projects/guzide-mertcan/desktop-hero.webp',
      desktopFull: '/projects/guzide-mertcan/desktop-full.webp',
      mobileHero: '/projects/guzide-mertcan/mobile-hero.webp',
      previewWebm: '/projects/guzide-mertcan/preview.webm',
    },
  },
  {
    slug: 'softinity',
    name: 'Softinity',
    url: 'https://softinity.space/',
    group: 'brand-software',
    platform: 'React SPA',
    brandColor: '#0A0E1A',
    accentColor: '#1E3A5F', // Proposed ambient highlight (unverified); verified site theme is #0A0E1A
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/softinity/desktop-hero.webp',
      desktopFull: '/projects/softinity/desktop-full.webp',
      mobileHero: '/projects/softinity/mobile-hero.webp',
      previewWebm: '/projects/softinity/preview.webm',
    },
  },
];
