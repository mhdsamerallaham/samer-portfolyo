import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FOOTER_COPY = {
  tr: {
    tagline: 'Shopify, İKAS ve modern web mimarileriyle yüksek dönüşümlü e-ticaret sistemleri.',
    cols: [
      {
        title: 'Hizmetler',
        links: [
          { label: 'E-Ticaret Site Kurulumu', to: '/eticaret-site-kurulumu' },
          { label: 'Hız & CRO Optimizasyonu', to: '/eticaret-optimizasyon' },
          { label: 'Stok & Depo Otomasyonu', to: '/stok-ve-depo-sistemi' },
          { label: 'Özel Yazılım Geliştirme', to: '/ozel-yazilim-gelistirme' },
        ],
      },
      {
        title: 'Yerel & Keşif',
        links: [
          { label: 'Fatih Web Tasarım', to: '/fatih-web-tasarim' },
          { label: 'İstanbul Web Tasarım', to: '/istanbul-web-tasarim' },
          { label: 'Başarı Hikayeleri', to: '/basari-hikayeleri' },
          { label: 'Blog & Rehberler', to: '/blog' },
        ],
      },
      {
        title: 'Bilgi & İletişim',
        links: [
          { label: 'Hakkımda', to: '/hakkimda' },
          { label: 'Sıkça Sorulan Sorular', to: '/faq' },
          { label: 'İletişim & Ücretsiz Analiz', to: '/iletisim' },
        ],
      },
    ],
    location: 'Fatih, İstanbul — TR',
    clockLabel: 'İSTANBUL SAATİ',
  },
  en: {
    tagline: 'High-converting e-commerce engineering on Shopify, İKAS, and modern React architectures.',
    cols: [
      {
        title: 'Services',
        links: [
          { label: 'E-Commerce Setup', to: '/en/ecommerce-setup' },
          { label: 'Speed & CRO Optimization', to: '/en/ecommerce-optimization' },
          { label: 'Inventory Automation', to: '/en/inventory-stock-automation' },
          { label: 'Custom Software', to: '/en/custom-software' },
        ],
      },
      {
        title: 'Local & Work',
        links: [
          { label: 'Fatih Web Design', to: '/en/fatih-web-design' },
          { label: 'Istanbul Web Design', to: '/en/istanbul-web-design' },
          { label: 'Case Studies', to: '/en/case-studies' },
          { label: 'Blog & Guides', to: '/en/blog' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Samer', to: '/en/about' },
          { label: 'FAQ', to: '/en/faq' },
          { label: 'Contact & Free Audit', to: '/en/contact' },
        ],
      },
    ],
    location: 'Fatih, Istanbul — TR',
    clockLabel: 'ISTANBUL TIME',
  },
  ar: {
    tagline: 'هندسة متاجر إلكترونية عالية التحويل على شوبيفاي وإيكاس ومعماريات الويب الحديثة.',
    cols: [
      {
        title: 'الخدمات',
        links: [
          { label: 'إنشاء متجر شوبيفاي', to: '/ar/shopify-setup-turkey' },
          { label: 'تحسين السرعة والتحويل', to: '/ar/ecommerce-optimization' },
          { label: 'أتمتة المخزون والمستودع', to: '/ar/stock-inventory-system' },
          { label: 'برمجيات مخصصة', to: '/ar/custom-software' },
        ],
      },
      {
        title: 'الأعمال والمحتوى',
        links: [
          { label: 'تصميم مواقع الفاتح', to: '/ar/fatih-web-design' },
          { label: 'تصميم مواقع إسطنبول', to: '/ar/istanbul-web-design' },
          { label: 'قصص النجاح', to: '/ar/case-studies' },
          { label: 'المدونة والأدلة', to: '/ar/blog' },
        ],
      },
      {
        title: 'المعلومات والتواصل',
        links: [
          { label: 'حول سامر اللحام', to: '/ar/about' },
          { label: 'الأسئلة الشائعة', to: '/ar/faq' },
          { label: 'تواصل معنا', to: '/ar/contact' },
        ],
      },
    ],
    location: 'الفاتح، إسطنبول — تركيا',
    clockLabel: 'توقيت إسطنبول',
  },
};

function useIstanbulTime() {
  const [time, setTime] = useState('--:--:--');
  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('tr-TR', {
          timeZone: 'Europe/Istanbul',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('UTC+3');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function V2Footer({ lang = 'tr' }) {
  const copy = FOOTER_COPY[lang] || FOOTER_COPY.tr;
  const isRtl = lang === 'ar';
  const istanbulTime = useIstanbulTime();

  return (
    <footer className="border-t border-[#F4F0E8]/10 bg-[#0B0C0E] pt-16 sm:pt-24 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Mega Editorial Wordmark */}
        <div className="pb-12 sm:pb-16 border-b border-[#F4F0E8]/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="v2-tabular text-[11px] uppercase tracking-[0.16em] text-[#D4843E] block mb-3">
              SOFTINITY • {copy.location}
            </span>
            <p className="v2-display font-extrabold text-[clamp(2.25rem,7vw,5.75rem)] leading-[0.95] text-[#F4F0E8] tracking-tight">
              {isRtl ? 'سامر اللحام' : 'SAMER ALLAHAM'}
            </p>
          </div>
          <p className="text-sm sm:text-base text-[#A6A095] max-w-sm leading-relaxed">
            {copy.tagline}
          </p>
        </div>

        {/* Middle 4-Column SEO Link Index */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#F4F0E8]/10">
          {copy.cols.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#78736A] mb-4">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#A6A095] hover:text-[#F4F0E8] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Direct Channels */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#78736A] mb-4">
              {isRtl ? 'قنوات مباشرة' : lang === 'en' ? 'Direct Channels' : 'Doğrudan İletişim'}
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href="https://wa.me/905394611684"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4843E] hover:text-[#E59852] font-semibold inline-flex items-center gap-1"
                >
                  <span dir="ltr">+90 539 461 1684 (WhatsApp)</span>
                  <ArrowUpRight size={14} className={isRtl ? '-scale-x-100' : ''} />
                </a>
              </li>
              <li>
                <a
                  href="mailto:samerallaham3@gmail.com"
                  className="text-[#A6A095] hover:text-[#F4F0E8] transition-colors"
                >
                  samerallaham3@gmail.com
                </a>
              </li>
              <li className="pt-2 flex flex-wrap gap-3 text-xs text-[#78736A]">
                <a href="https://github.com/mhdsamerallaham" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F0E8]">GitHub</a>
                <a href="https://www.linkedin.com/in/samer-allaham-18a784162/" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F0E8]">LinkedIn</a>
                <a href="https://x.com/samerallaham" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4F0E8]">X</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Coordinates & Live Clock (ui-monospace + tabular-nums, zero JetBrains Mono) */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78736A]">
          <div className="v2-tabular flex flex-wrap items-center gap-x-5 gap-y-1" dir="ltr">
            <span>41.0186° N, 28.9404° E</span>
            <span className="text-[#F4F0E8]/20">|</span>
            <span>
              {copy.clockLabel}: <strong className="text-[#F4F0E8] font-medium">{istanbulTime}</strong>
            </span>
          </div>
          <p className="v2-tabular">
            © {new Date().getFullYear()} Samer Allaham / Softinity
          </p>
        </div>
      </div>
    </footer>
  );
}
