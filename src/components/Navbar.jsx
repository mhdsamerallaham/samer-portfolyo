import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { getLocalizedPath, getLanguageUrl } from '../utils/navigation';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const lang = i18n.language || 'tr';
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const navItems = [
    { num: '01', name: t('nav.services'), path: getLocalizedPath('/hizmetler', lang) },
    { num: '02', name: t('nav.case_studies'), path: getLocalizedPath('/basari-hikayeleri', lang) },
    { num: '03', name: t('nav.blog'), path: getLocalizedPath('/blog', lang) },
    {
      num: '04',
      name: t('nav.faq', { defaultValue: lang === 'tr' ? 'SSS' : lang === 'ar' ? 'الأسئلة' : 'FAQ' }),
      path: getLocalizedPath('/faq', lang),
    },
    { num: '05', name: t('nav.about'), path: getLocalizedPath('/hakkimda', lang) },
    { num: '06', name: t('nav.contact'), path: getLocalizedPath('/iletisim', lang) },
  ];

  const handleLangChange = (targetLang) => {
    i18n.changeLanguage(targetLang);
    const targetUrl = getLanguageUrl(location.pathname, targetLang);
    navigate(targetUrl);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[2000] transition-all duration-200 ${
          scrolled
            ? 'bg-[#050A1C]/96 border-b border-[#E9E4D8]/22 py-2.5'
            : 'bg-[#050A1C]/82 border-b border-[#E9E4D8]/14 py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link
            to={getLocalizedPath('/', lang)}
            className="flex items-baseline gap-2 text-start group shrink-0"
            aria-label="Samer Allaham Home"
          >
            <span className="ss-display text-2xl sm:text-3xl tracking-tight text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
              SAMER<sup className="text-[11px] font-normal align-super ms-0.5">®</sup>
            </span>
            <span className="hidden xl:inline ss-mono text-[10px] text-[#A6B2D0] uppercase">
              / SOFTINITY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-baseline gap-1.5 text-xs uppercase tracking-[0.12em] font-semibold transition-colors pb-0.5 border-b-2 ${
                    isActive
                      ? 'text-[#E9E4D8] border-[#FF5B1F]'
                      : 'text-[#E9E4D8]/78 border-transparent hover:text-[#E9E4D8]'
                  }`
                }
              >
                <span className="ss-mono text-[10px] text-[#FF5B1F]">{item.num}</span>
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right Cluster: Lang Switcher + Orange CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="flex items-center border border-[#E9E4D8]/22 bg-[#0A1330]/85"
              role="group"
              aria-label="Language switcher"
            >
              {['tr', 'en', 'ar'].map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLangChange(code)}
                    aria-current={active ? 'true' : undefined}
                    className={`px-2 sm:px-2.5 py-1.5 ss-mono text-[11px] uppercase transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#E9E4D8] text-[#050A1C] font-bold'
                        : 'text-[#A6B2D0] hover:text-[#E9E4D8]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <Link
              to={getLocalizedPath('/iletisim', lang)}
              className="max-sm:!hidden ss-btn-primary px-4 py-2 text-xs uppercase whitespace-nowrap"
            >
              <span>{t('nav.cta')}</span>
              <ArrowUpRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#E9E4D8]/30 text-[#E9E4D8] hover:border-[#FF5B1F] cursor-pointer"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Big-Type Full-Screen Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          dir={isRtl ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-[2100] bg-[#050A1C] text-[#E9E4D8] flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E4D8]/22">
            <Link to={getLocalizedPath('/', lang)} className="ss-display text-3xl text-[#E9E4D8]">
              SAMER®
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 border border-[#E9E4D8]/35 flex items-center justify-center text-[#E9E4D8] cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-2 my-6">
            <Link
              to={getLocalizedPath('/', lang)}
              className="flex items-baseline justify-between py-2.5 border-b border-[#E9E4D8]/16 text-start group"
            >
              <span className="ss-display text-4xl text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
                {t('nav.home')}
              </span>
              <span className="ss-mono text-xs text-[#FF5B1F]">00</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-baseline justify-between py-2.5 border-b border-[#E9E4D8]/16 text-start group"
              >
                <span className="ss-display text-4xl text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
                  {item.name}
                </span>
                <span className="ss-mono text-xs text-[#FF5B1F]">{item.num}</span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-4 border-t border-[#E9E4D8]/22">
            <Link
              to={getLocalizedPath('/iletisim', lang)}
              className="ss-btn-primary w-full py-3.5 text-sm uppercase"
            >
              <span>{t('nav.cta')}</span>
              <ArrowUpRight size={16} />
            </Link>
            <div className="flex items-center justify-between text-xs ss-mono text-[#A6B2D0]">
              <span dir="ltr">41.0186° N, 28.9404° E</span>
              <span>FATİH, İSTANBUL</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
