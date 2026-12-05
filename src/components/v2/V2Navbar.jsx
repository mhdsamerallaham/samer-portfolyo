import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import SignatureButton from './SignatureButton';

const NAV_COPY = {
  tr: {
    links: [
      { label: 'Hero', href: '#hero' },
      { label: 'Projeler (3D)', href: '#projects' },
      { label: 'Renk & Tipografi', href: '#style-tile' },
      { label: 'Bileşenler', href: '#components' },
    ],
    cta: 'Ücretsiz Analiz',
    badge: 'ÖNİZLEME 4B-1 • NOINDEX',
  },
  en: {
    links: [
      { label: 'Hero', href: '#hero' },
      { label: 'Projects (3D)', href: '#projects' },
      { label: 'Color & Type', href: '#style-tile' },
      { label: 'Components', href: '#components' },
    ],
    cta: 'Free Audit',
    badge: 'PREVIEW 4B-1 • NOINDEX',
  },
  ar: {
    links: [
      { label: 'الواجهة', href: '#hero' },
      { label: 'المشاريع (3D)', href: '#projects' },
      { label: 'الألوان والخطوط', href: '#style-tile' },
      { label: 'المكوّنات', href: '#components' },
    ],
    cta: 'تحليل مجاني',
    badge: 'معاينة 4B-1 • NOINDEX',
  },
};

export default function V2Navbar({ lang = 'tr' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = NAV_COPY[lang] || NAV_COPY.tr;
  const isRtl = lang === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const langPaths = [
    { code: 'tr', label: 'TR', to: '/design-preview-c' },
    { code: 'en', label: 'EN', to: '/en/design-preview-c' },
    { code: 'ar', label: 'AR', to: '/ar/design-preview-c' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'h-[60px] bg-[#0B0C0E]/92 backdrop-blur-md border-b border-[#F4F0E8]/10'
          : 'h-[76px] bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] h-full mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Brand Monogram */}
        <a
          href="#hero"
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#D4843E] rounded"
        >
          <span className="w-8 h-8 rounded-[6px] border border-[#D4843E]/45 bg-[#121417] flex items-center justify-center v2-display font-extrabold text-sm text-[#D4843E] group-hover:border-[#D4843E] transition-colors">
            S
          </span>
          <div className="flex flex-col leading-none">
            <span className="v2-display font-bold text-sm tracking-tight text-[#F4F0E8]">
              {isRtl ? 'سامر اللحام' : 'Samer Allaham'}
            </span>
            <span className="v2-tabular text-[10px] uppercase tracking-[0.14em] text-[#78736A] mt-0.5">
              SOFTINITY
            </span>
          </div>
        </a>

        {/* Center Architectural Links */}
        <nav aria-label="Primary preview navigation" className="hidden lg:flex items-center gap-7">
          {copy.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#A6A095] hover:text-[#F4F0E8] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:inset-inline-start-0 after:w-0 after:h-[1px] after:bg-[#D4843E] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Language Switcher + CTA */}
        <div className="flex items-center gap-3">
          <div
            className="flex items-center rounded-md border border-[#F4F0E8]/10 bg-[#121417] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {langPaths.map((item) => {
              const active = lang === item.code;
              return (
                <Link
                  key={item.code}
                  to={item.to}
                  className={`v2-tabular text-[11px] font-semibold px-2.5 py-1 rounded-[4px] transition-colors ${
                    active
                      ? 'bg-[#D4843E] text-[#0B0C0E]'
                      : 'text-[#A6A095] hover:text-[#F4F0E8]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden sm:block shrink-0">
            <SignatureButton
              href="#components"
              variant="primary"
              className="!py-2 !px-4 !text-xs whitespace-nowrap"
              icon={<ArrowUpRight size={14} className={isRtl ? '-scale-x-100' : ''} />}
            >
              {copy.cta}
            </SignatureButton>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-md border border-[#F4F0E8]/12 bg-[#121417] text-[#F4F0E8] hover:border-[#D4843E]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B0C0E] border-b border-[#F4F0E8]/10 px-6 py-6 flex flex-col gap-5">
          <span className="v2-tabular text-[11px] uppercase tracking-[0.14em] text-[#D4843E]">
            {copy.badge}
          </span>
          <nav className="flex flex-col gap-4">
            {copy.links.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-3 v2-display text-2xl font-bold text-[#F4F0E8] hover:text-[#D4843E] transition-colors"
              >
                <span className="v2-tabular text-xs text-[#78736A]">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <SignatureButton
            href="#components"
            onClick={() => setMobileOpen(false)}
            variant="primary"
            className="w-full"
            icon={<ArrowUpRight size={15} className={isRtl ? '-scale-x-100' : ''} />}
          >
            {copy.cta}
          </SignatureButton>
        </div>
      )}
    </header>
  );
}
