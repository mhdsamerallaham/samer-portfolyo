import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react';
import { getLocalizedPath } from '../../utils/navigation';

function getIstanbulTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '00:00:00';
  }
}

export default function ShutterFooter({ lang }) {
  const [clock, setClock] = useState(getIstanbulTime);
  const year = new Date().getFullYear();

  useEffect(() => {
    const id = setInterval(() => setClock(getIstanbulTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const sitemapLinks = [
    { tr: '/', label: lang === 'tr' ? 'Ana Sayfa' : lang === 'ar' ? 'الرئيسية' : 'Home' },
    { tr: '/hizmetler', label: lang === 'tr' ? 'Hizmetler' : lang === 'ar' ? 'الخدمات' : 'Services' },
    { tr: '/basari-hikayeleri', label: lang === 'tr' ? 'Başarı Hikâyeleri' : lang === 'ar' ? 'قصص النجاح' : 'Case Studies' },
    { tr: '/blog', label: lang === 'tr' ? 'Blog' : lang === 'ar' ? 'المدونة' : 'Blog' },
    { tr: '/faq', label: lang === 'tr' ? 'Sıkça Sorulan Sorular' : lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ' },
    { tr: '/hakkimda', label: lang === 'tr' ? 'Hakkımda' : lang === 'ar' ? 'عني' : 'About' },
    { tr: '/iletisim', label: lang === 'tr' ? 'İletişim' : lang === 'ar' ? 'اتصل بي' : 'Contact' },
  ];

  const serviceLinks = [
    { tr: '/eticaret-site-kurulumu', label: lang === 'tr' ? 'E-Ticaret Kurulumu' : lang === 'ar' ? 'إنشاء متجر إلكتروني' : 'E-Commerce Setup' },
    { tr: '/eticaret-optimizasyon', label: lang === 'tr' ? 'Dönüşüm & Hız (CRO)' : lang === 'ar' ? 'تحسين التحويل والسرعة' : 'CRO & Speed' },
    { tr: '/web-tasarim', label: lang === 'tr' ? 'Web Tasarım' : lang === 'ar' ? 'تصميم المواقع' : 'Web Design' },
    { tr: '/stok-ve-depo-sistemi', label: lang === 'tr' ? 'Stok & API Entegrasyon' : lang === 'ar' ? 'المخزون والربط البرمجي' : 'Inventory API Sync' },
    { tr: '/fatih-web-tasarim', label: lang === 'tr' ? 'Fatih Web Tasarım' : lang === 'ar' ? 'تصميم مواقع الفاتح' : 'Fatih Web Design' },
    { tr: '/istanbul-web-tasarim', label: lang === 'tr' ? 'İstanbul Web Tasarım' : lang === 'ar' ? 'تصميم مواقع إسطنبول' : 'Istanbul Web Design' },
    { tr: '/ozel-yazilim-gelistirme', label: lang === 'tr' ? 'Özel Yazılım' : lang === 'ar' ? 'برمجيات مخصصة' : 'Custom Software' },
  ];

  const socialLinks = [
    { href: 'https://www.linkedin.com/in/samer-allaham-18a784162/', label: 'LinkedIn' },
    { href: 'https://github.com/mhdsamerallaham', label: 'GitHub' },
    { href: 'https://x.com/samerallaham', label: 'X / Twitter' },
    { href: 'https://www.instagram.com/samerallaham', label: 'Instagram' },
    { href: 'https://www.facebook.com/samerallaham', label: 'Facebook' },
    { href: 'https://share.google/IrAWdrTQOMekMNmwh', label: 'Google Maps' },
  ];

  return (
    <footer className="relative z-20 bg-[#050A1C] border-t-2 border-[#E9E4D8]/25 text-[#E9E4D8]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10">
        {/* Top grid: NAP + Internal SEO Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E9E4D8]/20">
          {/* Identity & NAP */}
          <div className="lg:col-span-4 flex flex-col gap-4 text-start">
            <div className="ss-mono text-[11px] text-[#FF5B1F] uppercase">
              00 // FATİH, İSTANBUL — TR · EN · AR
            </div>
            <p className="text-sm text-[#A6B2D0] leading-relaxed max-w-sm">
              {lang === 'tr'
                ? 'İstanbul Fatih merkezli Full-Stack E-Ticaret ve Web Geliştirici. Shopify, İKAS ve modern React sistemleriyle satışlarınızı ölçeklendiriyorum.'
                : lang === 'ar'
                ? 'مهندس ومطور متاجر إلكترونية ومواقع ويب في إسطنبول الفاتح. أبني أنظمة Shopify و İKAS و React عالية التحويل.'
                : 'Istanbul-based Full-Stack E-Commerce & Web Engineer. Scaling brands on Shopify, İKAS, and custom React architectures.'}
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs text-[#E9E4D8]/85 border-t border-[#E9E4D8]/16">
              <a
                href="https://share.google/IrAWdrTQOMekMNmwh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2 hover:text-[#FF5B1F] transition-colors"
              >
                <MapPin size={14} className="text-[#FF5B1F] shrink-0 mt-0.5" />
                <span>Akşemsettin Mah., Fatih, 34080 İstanbul, Türkiye</span>
              </a>
              <a
                href="tel:+905394611684"
                className="inline-flex items-center gap-2 hover:text-[#FF5B1F] transition-colors ss-tabular"
              >
                <Phone size={14} className="text-[#FF5B1F] shrink-0" />
                <span dir="ltr">+90 539 461 16 84</span>
              </a>
              <a
                href="mailto:samerallaham3@gmail.com"
                className="inline-flex items-center gap-2 hover:text-[#FF5B1F] transition-colors"
              >
                <Mail size={14} className="text-[#FF5B1F] shrink-0" />
                <span>samerallaham3@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Sitemap column */}
          <div className="lg:col-span-3 flex flex-col gap-3 text-start">
            <span className="ss-mono text-[11px] text-[#A6B2D0] uppercase">
              {lang === 'tr' ? '01 // SİTE HARİTASI' : lang === 'ar' ? '01 // خريطة الموقع' : '01 // SITEMAP'}
            </span>
            <ul className="flex flex-col gap-2">
              {sitemapLinks.map((item) => (
                <li key={item.tr}>
                  <Link
                    to={getLocalizedPath(item.tr, lang)}
                    className="text-sm text-[#E9E4D8]/80 hover:text-[#FF5B1F] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3 flex flex-col gap-3 text-start">
            <span className="ss-mono text-[11px] text-[#A6B2D0] uppercase">
              {lang === 'tr' ? '02 // HİZMETLER' : lang === 'ar' ? '02 // الخدمات' : '02 // SERVICES'}
            </span>
            <ul className="flex flex-col gap-2">
              {serviceLinks.map((item) => (
                <li key={item.tr}>
                  <Link
                    to={getLocalizedPath(item.tr, lang)}
                    className="text-sm text-[#E9E4D8]/80 hover:text-[#FF5B1F] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + Live Istanbul Clock */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-6 text-start">
            <div className="flex flex-col gap-3">
              <span className="ss-mono text-[11px] text-[#A6B2D0] uppercase">
                {lang === 'tr' ? '03 // PROFİLLER' : lang === 'ar' ? '03 // الروابط' : '03 // PROFILES'}
              </span>
              <ul className="flex flex-col gap-2">
                {socialLinks.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-[#E9E4D8]/80 hover:text-[#FF5B1F] transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#E9E4D8]/16 pt-3 ss-mono text-[11px] text-[#A6B2D0] flex flex-col gap-1">
              <span>ISTANBUL TRT (UTC+3)</span>
              <span className="text-[#E9E4D8] text-sm font-bold" dir="ltr">
                {clock}
              </span>
              <span dir="ltr">41.0186° N, 28.9404° E</span>
            </div>
          </div>
        </div>

        {/* Huge Architectural Wordmark (footer.design craft) */}
        <div className="py-8 border-b border-[#E9E4D8]/16 overflow-hidden select-none" aria-hidden="true">
          <div className="ss-mega text-[clamp(4.2rem,17vw,15.5rem)] leading-[0.82] tracking-[-0.03em] text-[#E9E4D8] flex items-baseline justify-between">
            <span>SAMER</span>
            <span className="text-[#FF5B1F]">®</span>
          </div>
        </div>

        {/* Bottom Legal / Availability bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ss-mono text-[11px] text-[#A6B2D0]">
          <span>© {year} SAMER ALLAHAM — SOFTINITY. ISTANBUL, TR.</span>
          <span className="inline-flex items-center gap-2 text-[#E9E4D8]">
            <span className="w-2 h-2 bg-[#FF5B1F] inline-block" />
            <span>
              {lang === 'tr'
                ? 'YENİ PROJELERE AÇIK'
                : lang === 'ar'
                ? 'متاح للمشاريع الجديدة'
                : 'AVAILABLE FOR NEW PROJECTS'}
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
