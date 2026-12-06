/**
 * samer.life — Single Source of Truth for Live Reference Projects (Bölüm 10)
 *
 * Rules:
 * - Only verified platforms are populated; unverified ones stay empty ("").
 * - Two brand color values per project:
 *   - `brandBase`: dominant site background/surface
 *   - `brandPrimary`: logo/button/editorial accent (used for ambient halo on obsidian)
 * - Copy lives in lazy-loaded `src/data/projectsCopy.js` (zero impact on main locales chunk).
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
    brandBase: '#002664',
    brandPrimary: '#3B74D4',
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/taam-club/desktop-hero.webp',
      desktopFull: '/projects/taam-club/desktop-full.webp',
      fullTiles: [
        '/projects/taam-club/full-tile-0.webp',
        '/projects/taam-club/full-tile-1.webp',
        '/projects/taam-club/full-tile-2.webp',
      ],
      fullHeight: 8674,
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
    brandBase: '#1A080E',
    brandPrimary: '#A63A5B', // Derived from verified #4A1525 burgundy for obsidian visibility
    brandThemeHex: '#4A1525',
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/aio-coffee/desktop-hero.webp',
      desktopFull: '/projects/aio-coffee/desktop-full.webp',
      fullTiles: [
        '/projects/aio-coffee/full-tile-0.webp',
        '/projects/aio-coffee/full-tile-1.webp',
        '/projects/aio-coffee/full-tile-2.webp',
      ],
      fullHeight: 8339,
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
    brandBase: '#240911',
    brandPrimary: '#BA3C62', // Derived from verified #5E142B crimson roast
    brandThemeHex: '#5E142B',
    colorSource: 'verified',
    languages: ['TR'],
    media: {
      desktopHero: '/projects/aio-toptan/desktop-hero.webp',
      desktopFull: '/projects/aio-toptan/desktop-full.webp',
      fullTiles: ['/projects/aio-toptan/full-tile-0.webp'],
      fullHeight: 3582,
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
    brandBase: '#2B2D22',
    brandPrimary: '#6F7255',
    colorSource: 'verified',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/nourla/desktop-hero.webp',
      desktopFull: '/projects/nourla/desktop-full.webp',
      fullTiles: [
        '/projects/nourla/full-tile-0.webp',
        '/projects/nourla/full-tile-1.webp',
      ],
      fullHeight: 6549,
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
    brandBase: '#B3B3B2',
    brandPrimary: '#8C252C', // Extracted crimson accent (#481013 lifted for dark obsidian halo)
    colorSource: 'extracted',
    languages: ['TR'],
    media: {
      desktopHero: '/projects/minel-ask/desktop-hero.webp',
      desktopFull: '/projects/minel-ask/desktop-full.webp',
      fullTiles: [
        '/projects/minel-ask/full-tile-0.webp',
        '/projects/minel-ask/full-tile-1.webp',
      ],
      fullHeight: 5249,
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
    brandBase: '#131110',
    brandPrimary: '#8F7660', // Extracted warm stone/bronze (#725E4D lifted for dark halo)
    colorSource: 'extracted',
    languages: ['TR'],
    media: {
      desktopHero: '/projects/shesea/desktop-hero.webp',
      desktopFull: '/projects/shesea/desktop-full.webp',
      fullTiles: [
        '/projects/shesea/full-tile-0.webp',
        '/projects/shesea/full-tile-1.webp',
      ],
      fullHeight: 5113,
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
    brandBase: '#F6F2EF',
    brandPrimary: '#7C2942', // Extracted from "Kitabı Edin" burgundy button & #2C1C20 plum nav
    colorSource: 'extracted',
    needsRecapture: true, // Placeholder text detected on live page; desktopFull & previewWebm disabled until recapture
    languages: ['TR'],
    media: {
      desktopHero: '/projects/guzide-mertcan/desktop-hero.webp',
      desktopFull: '',
      fullTiles: [],
      fullHeight: 0,
      mobileHero: '/projects/guzide-mertcan/mobile-hero.webp',
      previewWebm: '',
    },
  },
  {
    slug: 'softinity',
    name: 'Softinity',
    url: 'https://softinity.space/',
    group: 'brand-software',
    platform: 'React SPA',
    brandBase: '#0A0E1A',
    brandPrimary: '#1E3A5F', // Proposed ambient highlight (unverified); verified site theme is #0A0E1A
    colorSource: 'verified-base-proposed-primary',
    languages: ['TR', 'EN'],
    media: {
      desktopHero: '/projects/softinity/desktop-hero.webp',
      desktopFull: '/projects/softinity/desktop-full.webp',
      fullTiles: [
        '/projects/softinity/full-tile-0.webp',
        '/projects/softinity/full-tile-1.webp',
      ],
      fullHeight: 3876,
      mobileHero: '/projects/softinity/mobile-hero.webp',
      previewWebm: '/projects/softinity/preview.webm',
    },
  },
];
