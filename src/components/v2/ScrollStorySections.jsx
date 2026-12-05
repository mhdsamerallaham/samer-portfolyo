import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, CheckCircle2, Cpu, Gauge, Layers, Sparkles, X } from 'lucide-react';
import { getLocalizedPath } from '../../utils/navigation';
import SplitReveal from './SplitReveal';

const TRANSITION1_COPY = {
  tr: {
    eyebrow: '02 / SİSTEM İNŞASI • SHOPIFY & İKAS',
    title: 'Sadece vitrin değil, satış ve stok akışını yöneten sistemler.',
    subtitle:
      'Ajanslar şablon kurar, sıradan geliştiriciler yalnızca koda bakar. İkisini birleştirerek 1.1s altında açılan, dönüşüm odaklı ve otomatik e-ticaret mimarileri inşa ediyorum.',
    agencyLabel: 'GELENEKSEL AJANS',
    samerLabel: 'SAMER İLE MÜHENDİSLİK',
    rows: [
      {
        param: 'Mobil Hız & Core Web Vitals',
        agency: '40–60 skor, 3.5s–6s açılış',
        samer: '90+ skor, < 1.1s LCP',
      },
      {
        param: 'Checkout & Dönüşüm (CRO)',
        agency: 'Hazır şablon ödeme adımı',
        samer: 'Sürtünmesiz özel UX ve CRO',
      },
      {
        param: 'Stok, ERP & Pazaryeri API',
        agency: 'Manuel takip veya ek dış maliyet',
        samer: 'İki yönlü < 100ms webhook senkronu',
      },
      {
        param: 'İletişim & Teslimat',
        agency: 'Aracı müşteri temsilcisi, 4–8 hafta',
        samer: 'Doğrudan baş mühendis, 3–7 iş günü',
      },
    ],
    fallbackBadge: 'Shopify ↔ İKAS • Çift Yönlü API & Veri Akışı',
  },
  en: {
    eyebrow: '02 / COMMERCE ENGINEERING • SHOPIFY & İKAS',
    title: 'Not just storefronts — revenue and inventory systems.',
    subtitle:
      'Agencies copy templates; generic coders ignore conversion. I combine UX, speed engineering, and API automation into end-to-end commerce systems.',
    agencyLabel: 'TRADITIONAL AGENCY',
    samerLabel: 'WITH SAMER',
    rows: [
      {
        param: 'Mobile Speed & Vitals',
        agency: '40–60 score, 3.5s–6s load',
        samer: '90+ score, < 1.1s LCP',
      },
      {
        param: 'Checkout & Conversion (CRO)',
        agency: 'Default template checkout',
        samer: 'Custom frictionless UX & CRO',
      },
      {
        param: 'Stock, ERP & Marketplace API',
        agency: 'Manual or costly external vendor',
        samer: 'Bi-directional < 100ms webhooks',
      },
      {
        param: 'Communication & Delivery',
        agency: 'Account managers, 4–8 weeks',
        samer: 'Direct senior engineer, 3–7 days',
      },
    ],
    fallbackBadge: 'Shopify ↔ İKAS • Bi-Directional API Data Flow',
  },
  ar: {
    eyebrow: '02 / هندسة التجارة الإلكترونية • شوبيفاي وإيكاس',
    title: 'ليست مجرد واجهات، بل أنظمة متكاملة للمبيعات والمخزون.',
    subtitle:
      'الوكالات تنسخ القوالب، والمطور التقليدي يهمل التحويل. أجمع بين تجربة المستخدم، وهندسة السرعة، وأتمتة الـ API في نظام واحد.',
    agencyLabel: 'الوكالة التقليدية',
    samerLabel: 'مع المهندس سامر',
    rows: [
      {
        param: 'سرعة الهاتف و Core Web Vitals',
        agency: 'نقاط 40–60، تحميل 3.5–6 ثوانٍ',
        samer: 'نقاط 90+، أقل من 1.1 ثانية',
      },
      {
        param: 'مسار الدفع والتحويل (CRO)',
        agency: 'قالب دفع افتراضي دون تخصيص',
        samer: 'تجربة شراء سريعة ومخصصة',
      },
      {
        param: 'ربط المخزون و ERP والمنصات',
        agency: 'يدوي أو بتكلفة خارجية عالية',
        samer: 'مزامنة فورية عبر Webhook بأقل من 100ms',
      },
      {
        param: 'التواصل والتسليم',
        agency: 'وسطاء ومدراء حسابات، 4–8 أسابيع',
        samer: 'مباشرة مع المهندس، 3–7 أيام عمل',
      },
    ],
    fallbackBadge: 'Shopify ↔ İKAS • تدفق بيانات API ثنائي الاتجاه',
  },
};

const SERVICES_LIST = {
  tr: {
    eyebrow: '03 / UZMANLIK ALANLARI',
    title: '5 Çekirdek Mühendislik Hizmeti',
    subtitle: 'Her bir hizmetin üzerine geldiğinde sağdaki 3D mimari modül o uzmanlığa odaklanır.',
    cta: 'Hizmet Detayı',
    items: [
      {
        slug: '/eticaret-site-kurulumu',
        code: '01',
        icon: Layers,
        title: 'Shopify & İKAS Site Kurulumu',
        desc: 'Özel tema tasarımı, PayTR/iyzico ödeme ve kargo entegrasyonlarıyla 3–7 iş gününde anahtar teslim online mağaza.',
        objectLabel: '3D Modül: Mağaza Küp Mimarisi',
      },
      {
        slug: '/eticaret-optimizasyon',
        code: '02',
        icon: Gauge,
        title: 'Hız & Dönüşüm (CRO) Optimizasyonu',
        desc: 'Google Core Web Vitals 90+ performansı, < 1.1s LCP ve sepet terk oranını düşüren tek sayfa ödeme deneyimi.',
        objectLabel: '3D Modül: Performans Torus Halkası',
      },
      {
        slug: '/stok-ve-depo-sistemi',
        code: '03',
        icon: Box,
        title: 'Stok & Depo Otomasyonu',
        desc: 'Shopify, İKAS, Trendyol, Hepsiburada ve ERP sistemleri arasında anlık iki yönlü API stok senkronizasyonu.',
        objectLabel: '3D Modül: Senkronizasyon Oktahedronu',
      },
      {
        slug: '/urun-gorsel-ve-icerik',
        code: '04',
        icon: Sparkles,
        title: 'Ürün Görseli & Yapay Zeka İçerik',
        desc: 'Stüdyo kalitesinde yapay zeka ürün görselleri ve Google / AI arama motorlarına (GEO) uyumlu ürün açıklamaları.',
        objectLabel: '3D Modül: Optik Prizma',
      },
      {
        slug: '/ozel-yazilim-gelistirme',
        code: '05',
        icon: Cpu,
        title: 'Özel Yazılım & React / Next.js',
        desc: 'Kurumsal web uygulamaları, B2B sipariş portalları, özel REST/GraphQL API servisleri ve yüksek performanslı arayüzler.',
        objectLabel: '3D Modül: Mimari İkosahedron',
      },
    ],
  },
  en: {
    eyebrow: '03 / CORE CAPABILITIES',
    title: '5 Core Engineering Services',
    subtitle: 'Hover or focus any service to inspect its dedicated 3D architectural sculpture in the fixed stage.',
    cta: 'Explore Service',
    items: [
      {
        slug: '/eticaret-site-kurulumu',
        code: '01',
        icon: Layers,
        title: 'Shopify & İKAS Store Setup',
        desc: 'Turnkey storefronts launched in 3–7 business days with custom UX, payment gateways, and shipping integrations.',
        objectLabel: '3D Object: Modular Storefront Cube',
      },
      {
        slug: '/eticaret-optimizasyon',
        code: '02',
        icon: Gauge,
        title: 'Speed & Conversion (CRO) Optimization',
        desc: '90+ Core Web Vitals, < 1.1s mobile LCP, and frictionless checkout flows engineered to reduce cart abandonment.',
        objectLabel: '3D Object: Performance Torus Ring',
      },
      {
        slug: '/stok-ve-depo-sistemi',
        code: '03',
        icon: Box,
        title: 'Inventory & Warehouse Automation',
        desc: 'Real-time bi-directional API webhooks syncing Shopify, İKAS, marketplaces, and ERP inventory without manual errors.',
        objectLabel: '3D Object: Sync Octahedron',
      },
      {
        slug: '/urun-gorsel-ve-icerik',
        code: '04',
        icon: Sparkles,
        title: 'Product Visuals & AI Content',
        desc: 'Studio-grade AI product photography pipelines and SEO/GEO-ready product descriptions at catalog scale.',
        objectLabel: '3D Object: Optical Prism',
      },
      {
        slug: '/ozel-yazilim-gelistirme',
        code: '05',
        icon: Cpu,
        title: 'Custom Software & React / Next.js',
        desc: 'Bespoke web applications, B2B wholesale ordering portals, and high-performance REST/GraphQL APIs.',
        objectLabel: '3D Object: Architectural Icosahedron',
      },
    ],
  },
  ar: {
    eyebrow: '03 / الخدمات الهندسية الأساسية',
    title: '5 خدمات أساسية لبناء ونمو المتاجر',
    subtitle: 'مرّر المؤشر أو حدّد أي خدمة لتتفاعل المجسمات ثلاثية الأبعاد المخصصة لها مباشرة.',
    cta: 'تفاصيل الخدمة',
    items: [
      {
        slug: '/eticaret-site-kurulumu',
        code: '01',
        icon: Layers,
        title: 'إنشاء متاجر شوبيفاي وإيكاس',
        desc: 'إطلاق متجر احترافي متكامل خلال 3–7 أيام عمل مع تصميم مخصص وبوابات الدفع والشحن.',
        objectLabel: 'مجسم 3D: مكعب المتجر المعياري',
      },
      {
        slug: '/eticaret-optimizasyon',
        code: '02',
        icon: Gauge,
        title: 'تحسين السرعة ومعدل التحويل (CRO)',
        desc: 'رفع مؤشرات Core Web Vitals فوق 90، زمن فتح أقل من 1.1 ثانية، وتبسيط مسار الدفع.',
        objectLabel: 'مجسم 3D: حلقة الأداء',
      },
      {
        slug: '/stok-ve-depo-sistemi',
        code: '03',
        icon: Box,
        title: 'أتمتة المخزون والمستودعات',
        desc: 'مزامنة فورية ثنائية الاتجاه عبر API بين شوبيفاي وإيكاس والمنصات وبرامج ERP دون أخطاء يدوية.',
        objectLabel: 'مجسم 3D: ثماني السطوح للمزامنة',
      },
      {
        slug: '/urun-gorsel-ve-icerik',
        code: '04',
        icon: Sparkles,
        title: 'صور المنتجات والمحتوى بالذكاء الاصطناعي',
        desc: 'إعداد صور منتجات بجودة استوديو وأوصاف متوافقة مع SEO ومحركات البحث الذكية (GEO).',
        objectLabel: 'مجسم 3D: الموشور البصري',
      },
      {
        slug: '/ozel-yazilim-gelistirme',
        code: '05',
        icon: Cpu,
        title: 'برمجيات مخصصة و React / Next.js',
        desc: 'تطوير تطبيقات ويب مخصصة، بوابات طلبات جملة B2B، وخدمات API سريعة وقابلة للتوسع.',
        objectLabel: 'مجسم 3D: البنية الهندسية',
      },
    ],
  },
};

export function TransitionCommerceSection({ lang = 'tr', hasWebGL = false }) {
  const copy = TRANSITION1_COPY[lang] || TRANSITION1_COPY.tr;

  return (
    <section
      id="transition-commerce"
      className="relative z-10 py-24 sm:py-32 border-b border-[#F4F0E8]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left/Start Real DOM Column: Consolidated Single Comparison Matrix */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="v2-tabular text-xs text-[#D4843E] block mb-2.5" dir="ltr">
              {copy.eyebrow}
            </span>
            <SplitReveal
              as="h2"
              lines={[copy.title]}
              className="v2-display font-extrabold text-[#F4F0E8] leading-[1.08] mb-4"
              style={{ fontSize: 'var(--v2-text-h2)' }}
            />
            <p className="text-sm sm:text-base text-[#A6A095] leading-relaxed max-w-[58ch]">
              {copy.subtitle}
            </p>
          </div>

          {/* Single Editorial Comparison Table (replaces old 3x duplicated blocks) */}
          <div className="v2-card overflow-hidden">
            <div className="grid grid-cols-12 px-4 py-3 border-b border-[#F4F0E8]/10 bg-[#0B0C0E]/70 text-[11px] font-bold uppercase tracking-[0.08em]">
              <span className="col-span-4 text-[#78736A]">
                {lang === 'ar' ? 'المعيار' : lang === 'en' ? 'Metric' : 'Kriter'}
              </span>
              <span className="col-span-4 text-[#78736A]">{copy.agencyLabel}</span>
              <span className="col-span-4 text-[#D4843E]">{copy.samerLabel}</span>
            </div>
            <div className="divide-y divide-[#F4F0E8]/8">
              {copy.rows.map((r) => (
                <div
                  key={r.param}
                  className="grid grid-cols-12 gap-2 px-4 py-3.5 text-xs sm:text-sm items-center"
                >
                  <span className="col-span-4 font-semibold text-[#F4F0E8]">{r.param}</span>
                  <span className="col-span-4 text-[#78736A] flex items-start gap-1.5">
                    <X size={13} className="text-rose-400/80 shrink-0 mt-0.5" />
                    <span>{r.agency}</span>
                  </span>
                  <span className="col-span-4 text-[#F4F0E8] font-medium flex items-start gap-1.5">
                    <CheckCircle2 size={13} className="text-[#D4843E] shrink-0 mt-0.5" />
                    <span>{r.samer}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right/End Visual Stage Area (Fixed 3D Canvas projects Shopify & İKAS cores here on desktop; static fallback on mobile/no-WebGL) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center min-h-[260px] lg:min-h-[380px]">
          {!hasWebGL && (
            <div className="w-full v2-card p-6 border-[#D4843E]/30 flex flex-col items-center text-center gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg border border-[#D4843E]/50 bg-[#0B0C0E] flex items-center justify-center v2-display font-bold text-xs text-[#F4F0E8]">
                  Shopify
                </div>
                <div className="h-[1px] w-12 bg-gradient-to-r from-[#D4843E]/20 via-[#D4843E] to-[#D4843E]/20" />
                <div className="w-16 h-16 rounded-lg border border-[#D4843E]/50 bg-[#0B0C0E] flex items-center justify-center v2-display font-bold text-xs text-[#D4843E]">
                  İKAS
                </div>
              </div>
              <span className="v2-tabular text-[11px] text-[#A6A095]">{copy.fallbackBadge}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function ServicesScrollSection({
  lang = 'tr',
  activeServiceIndex = 0,
  onSelectService,
  hasWebGL = false,
}) {
  const isRtl = lang === 'ar';
  const copy = SERVICES_LIST[lang] || SERVICES_LIST.tr;
  const activeItem = copy.items[activeServiceIndex] || copy.items[0];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="services"
      className="relative z-10 py-24 sm:py-32 border-b border-[#F4F0E8]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left/Start: 5 Real DOM Service Cards */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span className="v2-tabular text-xs text-[#D4843E] block mb-2.5" dir="ltr">
              {copy.eyebrow}
            </span>
            <SplitReveal
              as="h2"
              lines={[copy.title]}
              className="v2-display font-extrabold text-[#F4F0E8] leading-[1.08] mb-3"
              style={{ fontSize: 'var(--v2-text-h2)' }}
            />
            <p className="text-sm sm:text-base text-[#A6A095] leading-relaxed max-w-[54ch]">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {copy.items.map((svc, idx) => {
              const Icon = svc.icon;
              const isActive = idx === activeServiceIndex;
              return (
                <article
                  key={svc.slug}
                  onMouseEnter={() => onSelectService(idx)}
                  onFocus={() => onSelectService(idx)}
                  onClick={() => onSelectService(idx)}
                  className={`v2-card p-5 transition-all duration-300 cursor-pointer ${
                    isActive ? 'bg-[#191C21] border-[#D4843E]/55' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#D4843E] text-[#0B0C0E] border-[#D4843E]'
                            : 'bg-[#0B0C0E] text-[#D4843E] border-[#F4F0E8]/10'
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5 mb-1">
                          <span className="v2-tabular text-[11px] text-[#78736A]" dir="ltr">
                            {svc.code}
                          </span>
                          <h3 className="v2-display font-bold text-lg text-[#F4F0E8]">
                            {svc.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[#A6A095] leading-relaxed">
                          {svc.desc}
                        </p>
                      </div>
                    </div>
                    <Link
                      to={getLocalizedPath(svc.slug, lang)}
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${svc.title} — ${copy.cta}`}
                      className="p-2 rounded-md border border-[#F4F0E8]/10 text-[#A6A095] hover:text-[#D4843E] hover:border-[#D4843E]/50 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4843E]"
                    >
                      <ArrowUpRight size={16} className={isRtl ? '-scale-x-100' : ''} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right/End Sticky Stage Readout — Cleanly seated BELOW the 3D shader artifact */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center justify-end min-h-[220px] lg:min-h-[540px]">
          {!hasWebGL && (
            <div className="w-full v2-card p-6 border-[#D4843E]/35 flex flex-col items-center text-center gap-3 mb-4">
              <span className="w-14 h-14 rounded-xl bg-[#D4843E]/15 border border-[#D4843E]/40 flex items-center justify-center text-[#D4843E]">
                <ActiveIcon size={26} strokeWidth={1.75} />
              </span>
              <h4 className="v2-display font-bold text-lg text-[#F4F0E8]">{activeItem.title}</h4>
            </div>
          )}
          <div className="w-full mt-auto px-4 py-2.5 rounded-lg bg-[#0B0C0E]/90 border border-[#F4F0E8]/12 flex items-center justify-between text-[11px] v2-tabular text-[#A6A095]">
            <span className="text-[#D4843E]">{activeItem.code} / 05</span>
            <span>{activeItem.objectLabel}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
