import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { shutterAudio } from '../../design/shutterAudio';

export default function ShutterNavbar({ lang, copy, onJumpTo, onLanguageSwitch, soundEnabled, onToggleSound }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const chapters = [
    { id: 'ss-services', label: copy.nav.services, num: '01' },
    { id: 'ss-work', label: copy.nav.work, num: '02' },
    { id: 'ss-proof', label: copy.nav.proof, num: '03' },
    { id: 'ss-about', label: copy.nav.about, num: '04' },
  ];

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onJumpTo(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#050A1C]/92 backdrop-blur-md border-b border-[#E9E4D8]/22 py-2.5'
            : 'bg-[#050A1C]/55 border-b border-[#E9E4D8]/14 py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => handleNavClick('ss-entry')}
            className="flex items-baseline gap-2 text-start group cursor-pointer"
          >
            <span className="ss-display text-2xl sm:text-3xl tracking-tight text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
              SAMER<sup className="text-[11px] font-normal align-super ms-0.5">®</sup>
            </span>
            <span className="hidden xl:inline ss-mono text-[10px] text-[#A6B2D0] uppercase">
              / SOFTINITY
            </span>
          </button>

          {/* Desktop 4 chapter links */}
          <nav aria-label="Shutter Street chapters" className="hidden lg:flex items-center gap-7">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNavClick(ch.id)}
                className="group flex items-baseline gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#E9E4D8]/80 hover:text-[#E9E4D8] transition-colors cursor-pointer"
              >
                <span className="ss-mono text-[10px] text-[#FF5B1F]">{ch.num}</span>
                <span>{ch.label}</span>
              </button>
            ))}
          </nav>

          {/* Right cluster: Lang switcher, Sound toggle, Single orange CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* TR · EN · AR switcher */}
            <div
              className="flex items-center border border-[#E9E4D8]/22 bg-[#0A1330]/80"
              role="group"
              aria-label="Language switcher"
            >
              {['tr', 'en', 'ar'].map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageSwitch(code)}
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

            {/* Ambient Web Audio toggle (OFF by default) */}
            <button
              type="button"
              onClick={() => {
                const next = shutterAudio.toggle();
                onToggleSound(next);
              }}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? copy.nav.soundOn : copy.nav.soundOff}
              title={soundEnabled ? copy.nav.soundOn : copy.nav.soundOff}
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 border ss-mono text-[10px] uppercase transition-colors cursor-pointer ${
                soundEnabled
                  ? 'border-[#FF5B1F] text-[#FF5B1F] bg-[#FF5B1F]/10'
                  : 'border-[#E9E4D8]/22 text-[#A6B2D0] hover:text-[#E9E4D8]'
              }`}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span className="hidden md:inline">{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>

            {/* Primary orange CTA (desktop/tablet only; mobile has hero & drawer CTA) */}
            <button
              type="button"
              onClick={() => handleNavClick('ss-finale')}
              className="max-sm:!hidden ss-btn-primary px-4 py-2 text-xs uppercase whitespace-nowrap"
            >
              <span>{copy.nav.cta}</span>
              <ArrowUpRight size={14} />
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={copy.nav.menu}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#E9E4D8]/30 text-[#E9E4D8] hover:border-[#FF5B1F] cursor-pointer"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Big-Type Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-[#050A1C] text-[#E9E4D8] flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#E9E4D8]/22">
            <span className="ss-display text-3xl">SAMER®</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={copy.nav.close}
              className="w-10 h-10 border border-[#E9E4D8]/35 flex items-center justify-center text-[#E9E4D8] cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleNavClick(ch.id)}
                className="flex items-baseline justify-between py-3 border-b border-[#E9E4D8]/16 text-start group cursor-pointer"
              >
                <span className="ss-display text-5xl text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
                  {ch.label}
                </span>
                <span className="ss-mono text-sm text-[#FF5B1F]">{ch.num}</span>
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-4 border-t border-[#E9E4D8]/22">
            <button
              type="button"
              onClick={() => handleNavClick('ss-finale')}
              className="ss-btn-primary w-full py-3.5 text-sm uppercase"
            >
              <span>{copy.nav.cta}</span>
              <ArrowUpRight size={16} />
            </button>
            <div className="flex items-center justify-between text-xs ss-mono text-[#A6B2D0]">
              <span>41.0186° N, 28.9404° E</span>
              <Link to="/" className="underline hover:text-[#E9E4D8]">
                samer.life
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
