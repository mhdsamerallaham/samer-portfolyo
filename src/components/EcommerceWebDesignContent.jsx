import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Check, Layers, Gauge, ShieldCheck, BookOpen } from 'lucide-react';
import { getLocalizedPath } from '../utils/navigation';

export default function EcommerceWebDesignContent() {
  const { i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  const processSteps = isEn
    ? [
        {
          num: '01',
          title: 'Commercial Audit & Platform Architecture',
          body: 'We start by mapping your product catalog size, SKU variations, target markets (Turkey vs. global export), and payment/shipping requirements. Instead of forcing a one-size-fits-all template, we choose the exact engine—Shopify, İKAS, or WooCommerce—that maximizes net margin and keeps recurring app costs predictable.',
        },
        {
          num: '02',
          title: 'Mobile-First Conversion UX & Custom Storefront Design',
          body: 'Over 78% of e-commerce traffic in Turkey arrives on mobile devices. We design custom category filters, high-clarity product detail pages (PDP) with sticky add-to-cart bars, transparent shipping indicators, and frictionless one-page checkout flows engineered to cut cart abandonment.',
        },
        {
          num: '03',
          title: 'Payment, Cargo & Marketplace Integrations',
          body: 'We configure PayTR, iyzico, or Stripe with 3D Secure, connect Yurtiçi, Aras, MNG, or Kolay Gelsin shipping rules, and wire up real-time stock webhooks with Trendyol, Hepsiburada, and your ERP/accounting software so overselling drops to zero.',
        },
        {
          num: '04',
          title: 'Technical SEO, Core Web Vitals & Schema Markup',
          body: 'Before launch, every storefront is audited for 90+ mobile PageSpeed scores, WebP/AVIF media pipelines, clean canonical URLs, BreadcrumbList, Product, and FAQPage JSON-LD structured data, and AI-search readiness (GEO) for Google AI Overviews and ChatGPT.',
        },
        {
          num: '05',
          title: 'Launch, Analytics & 30-Day Post-Launch Support',
          body: 'We verify GA4 e-commerce events, Meta Pixel / Conversions API tracking, and live test orders before switching DNS. After launch, you receive full code/admin ownership plus 30 days of direct engineer support.',
        },
      ]
    : isAr
    ? [
        {
          num: '01',
          title: 'تحليل المشروع واختيار المنصة المناسبة',
          body: 'نبدأ بدراسة عدد المنتجات، التنوعات، الأسواق المستهدفة (تركيا أو التصدير العالمي) ومتطلبات الدفع والشحن. نختار البنية الأنسب بين شوبيفاي أو إيكاس أو ووكومرس لتقليل التكاليف الشهرية ورفع هامش الربح.',
        },
        {
          num: '02',
          title: 'تصميم واجهة متجر مخصصة تركز على الجوال والمبيعات',
          body: 'أكثر من 78% من زوار المتاجر يتصفحون عبر الهاتف. نصمم صفحات منتجات واضحة، زر شراء ثابت، وفلاتر ذكية، ومسار دفع في صفحة واحدة لتقليل التخلي عن السلة ورفع معدل التحويل.',
        },
        {
          num: '03',
          title: 'ربط بوابات الدفع، الشحن والمخزون',
          body: 'نربط بوابات الدفع المحلية والعالمية (iyzico، PayTR، Stripe) وشركات الشحن، مع مزامنة فورية للمخزون مع ترينديول وهيبسي بورادا وأنظمة المحاسبة لمنع أخطاء المخزون.',
        },
        {
          num: '04',
          title: 'السيو التقني، سرعة التحميل والبيانات المنظمة',
          body: 'نجهز المتجر لمؤشر سرعة 90+ على الجوال مع صور WebP، روابط كانونيكال نظيفة، وبيانات Schema.org للمنتجات والأسئلة الشائعة لضمان الظهور في جوجل ومحركات الذكاء الاصطناعي.',
        },
        {
          num: '05',
          title: 'الإطلاق، تتبع التحويلات ودعم 30 يوماً',
          body: 'نضبط تتبع GA4 و Meta Pixel ونجري طلبات تجريبية كاملة قبل النشر. تحصل على ملكية كاملة للمتجر مع 30 يوماً من الدعم الهندسي المباشر بعد الإطلاق.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Ticari Analiz ve Altyapı Mimarisi',
          body: 'Her e-ticaret sitesi tasarımı önce iş modelini doğru okumakla başlar. Ürün sayınız, varyant yapınız, hedef pazarınız (Türkiye içi veya e-ihracat) ve operasyon akışınız analiz edilir. Hazır kalıplara sıkışmadan; komisyon, hız ve uzun vadeli ölçeklenebilirlik açısından Shopify, İKAS veya WooCommerce arasından markanıza en yüksek net kârı getirecek altyapıyı birlikte netleştiririz.',
        },
        {
          num: '02',
          title: 'Özel Tasarım E-Ticaret Arayüzü (Mobil Öncelikli UX)',
          body: 'Türkiye’de e-ticaret trafiğinin yaklaşık %80’i mobil cihazlardan geliyor. E-ticaret web tasarımı sürecinde kategori filtreleme, tek dokunuşla beden/varyant seçimi, kaydırma boyunca görünür “Sepete Ekle” çubuğu (sticky CTA), şeffaf kargo göstergesi ve sadeleştirilmiş tek sayfa ödeme (one-page checkout) kurgusuyla ziyaretçinin satın alma yolundaki tüm sürtünmeleri kaldırıyoruz.',
        },
        {
          num: '03',
          title: 'Ödeme, Kargo ve Pazaryeri/Stok Entegrasyonları',
          body: 'PayTR, iyzico veya global satışlarda Stripe 3D Secure sanal POS kurulumları, desi/bölge bazlı kargo kuralları ve fatura akışları eksiksiz bağlanır. Çok kanallı çalışan işletmelerde Trendyol, Hepsiburada ve ERP sistemleriyle webhook tabanlı anlık stok senkronizasyonu kurularak stok aşımı cezaları sıfırlanır.',
        },
        {
          num: '04',
          title: 'Teknik SEO, Core Web Vitals ve Yapısal Veri (Schema)',
          body: 'Bir e-ticaret web tasarım firması veya uzmanı yalnızca görsel estetik teslim etmemelidir; sitenin Google’da bulunabilir olması gerekir. Her mağazayı 90+ mobil PageSpeed hedefiyle, WebP görsel sıkıştırma, temiz URL ve canonical hiyerarşisi, Product / BreadcrumbList / FAQPage JSON-LD şemaları ve yapay zeka arama motorları (GEO) uyumluluğuyla yayına alıyoruz.',
        },
        {
          num: '05',
          title: 'Ölçümleme, Yayına Alım ve 30 Gün Birebir Mühendislik Desteği',
          body: 'GA4 gelişmiş e-ticaret olayları, Meta Pixel + Conversions API ve canlı ödeme testleri doğrulandıktan sonra alan adınız sıfır kesintiyle yayına geçirilir. Tüm kaynak kodları ve yönetici erişimleri %100 size devredilir; yayından sonra 30 gün boyunca doğrudan geliştirici desteği sağlanır.',
        },
      ];

  const packages = isEn
    ? [
        {
          name: 'Launch Storefront',
          price: '₺20.000 – ₺35.000',
          timeline: '5–7 Business Days',
          ideal: 'New brands launching fast on Shopify or İKAS',
          items: [
            'Brand-tailored responsive storefront design',
            'PayTR / iyzico / Stripe payment + shipping setup',
            'Up to 50 products & collection architecture',
            'Core technical SEO, sitemap & GA4 / Meta Pixel',
          ],
        },
        {
          name: 'Custom Growth Store',
          price: '₺35.000 – ₺60.000',
          timeline: '10–15 Business Days',
          ideal: 'Scaling brands migrating or upgrading conversion rate',
          featured: true,
          items: [
            'Custom-designed PDP, cart drawer & one-page checkout UX',
            '90+ mobile Core Web Vitals speed engineering',
            'Multi-language (TR/EN/AR) & multi-currency export setup',
            'Full Product + FAQ JSON-LD schema & 30-day support',
          ],
        },
        {
          name: 'Enterprise & Custom Stack',
          price: '₺60.000+',
          timeline: '3–6 Weeks',
          ideal: 'B2B/B2C brands needing ERP, marketplace sync or headless React',
          items: [
            'Custom React / Next.js headless storefront or bespoke Liquid',
            'Real-time Trendyol, Hepsiburada & ERP stock API sync',
            'AI chatbot & automated SEO product content pipeline',
            'Dedicated SLA, staging environment & analytics dashboard',
          ],
        },
      ]
    : isAr
    ? [
        {
          name: 'باقة الانطلاق',
          price: '₺20.000 – ₺35.000',
          timeline: '5–7 أيام عمل',
          ideal: 'العلامات التجارية الجديدة على شوبيفاي أو إيكاس',
          items: [
            'تصميم متجر متجاوب متناسق مع هوية العلامة',
            'ربط بوابات الدفع (PayTR / iyzico / Stripe) والشحن',
            'تنظيم الأقسام وإضافة حتى 50 منتجاً',
            'تهيئة السيو التقني و GA4 و Meta Pixel',
          ],
        },
        {
          name: 'باقة النمو والتصميم المخصص',
          price: '₺35.000 – ₺60.000',
          timeline: '10–15 يوم عمل',
          ideal: 'المتاجر الساعية لرفع معدل التحويل والمبيعات',
          featured: true,
          items: [
            'تصميم مخصص لصفحة المنتج وسلة الشراء والدفع السريع',
            'هندسة سرعة الجوال 90+ Core Web Vitals',
            'دعم متعدد اللغات (TR/EN/AR) والعملات للتصدير',
            'بيانات Schema.org كاملة ودعم مباشر 30 يوماً',
          ],
        },
        {
          name: 'باقة الشركات والأنظمة الخاصة',
          price: '₺60.000+',
          timeline: '3–6 أسابيع',
          ideal: 'متاجر B2B/B2C التي تحتاج ربط ERP ومزامنة مخزون',
          items: [
            'واجهة مخصصة عبر React / Next.js أو تطوير Liquid متقدم',
            'مزامنة فورية للمخزون مع ترينديول والأنظمة المحاسبية',
            'شات بوت ذكي وأتمتة محتوى المنتجات',
            'بيئة اختبار مخصصة ولوحة متابعة أداء',
          ],
        },
      ]
    : [
        {
          name: 'Başlangıç Mağaza Paketi',
          price: '20.000 TL – 35.000 TL',
          timeline: '5–7 İş Günü',
          ideal: 'Shopify veya İKAS ile hızlı ve sağlam başlangıç yapmak isteyen markalar',
          items: [
            'Marka kimliğinize uyarlanmış mobil öncelikli e-ticaret tasarımı',
            'iyzico / PayTR / Stripe ödeme ve kargo kurulumu',
            '50 ürüne kadar kategori, filtre ve koleksiyon mimarisi',
            'Temel teknik SEO, Google Analytics 4 ve Meta Pixel kurulumu',
          ],
        },
        {
          name: 'Özel Tasarım & Dönüşüm Paketi',
          price: '35.000 TL – 60.000 TL',
          timeline: '10–15 İş Günü',
          ideal: 'Mevcut mağazasını yenileyen veya reklam bütçesinden yüksek dönüşüm bekleyen markalar',
          featured: true,
          items: [
            'Özel tasarım ürün sayfası (PDP), yan sepet ve hızlı ödeme UX akışı',
            '90+ mobil Core Web Vitals hız ve görsel optimizasyonu',
            'Çok dilli (TR/EN/AR) ve çoklu para birimli e-ihracat altyapısı',
            'Product + Breadcrumb + FAQ JSON-LD şema ve 30 gün doğrudan destek',
          ],
        },
        {
          name: 'Kurumsal & Özel Yazılım Paketi',
          price: '60.000 TL+',
          timeline: '3–6 Hafta',
          ideal: 'B2B/B2C toptan satış, pazaryeri + ERP stok entegrasyonu isteyen işletmeler',
          items: [
            'React / Next.js headless mağaza veya ileri düzey özel Liquid/API geliştirme',
            'Trendyol, Hepsiburada, Logo/Paraşüt anlık webhook stok senkronizasyonu',
            'Yapay zeka chatbot ve SEO uyumlu ürün içerik otomasyonu',
            'Test (staging) ortamı, performans izleme ve kurumsal SLA desteği',
          ],
        },
      ];

  const relatedGuides = [
    {
      to: '/blog/shopify-mi-ikas-mi-turkiye-icin-en-dogru-secim',
      tag: 'PLATFORM',
      title: isEn
        ? 'Shopify vs İKAS: Which Platform Wins in Turkey?'
        : isAr
        ? 'شوبيفاي أم إيكاس: أيهما الأفضل لمتجرك في تركيا؟'
        : 'Shopify mı İKAS mı? Türkiye İçin En Doğru E-Ticaret Seçimi',
    },
    {
      to: '/blog/e-ticaret-web-tasarim-rehberi-2026',
      tag: 'REHBER',
      title: isEn
        ? '2026 E-Commerce Web Design Guide: UX & Conversion Architecture'
        : isAr
        ? 'دليل تصميم مواقع التجارة الإلكترونية 2026'
        : 'E-Ticaret Web Tasarım Rehberi 2026: Satış Getiren Mağaza Mimarisi',
    },
    {
      to: '/blog/sepete-ekleniyor-ama-satilmiyor-sorunun-kaynagi-ne',
      tag: 'CRO',
      title: isEn
        ? 'Added to Cart But Not Buying? How to Fix Checkout Drop-Off'
        : isAr
        ? 'يضيفون للسلة ولا يشترون: كيف تعالج التخلي عن السلة؟'
        : 'Sepete Ekleniyor Ama Satılmıyor: Ödeme Sayfası Terk Çözümleri',
    },
    {
      to: '/blog/eticaret-90-plus-core-web-vitals-hiz-performans-ipuclari',
      tag: 'HIZ & SEO',
      title: isEn
        ? '90+ Core Web Vitals Speed Guide for E-Commerce Stores'
        : isAr
        ? 'دليل تسريع المتاجر الإلكترونية وتحقيق 90+ Core Web Vitals'
        : 'E-Ticaret Sitelerinde 90+ Core Web Vitals Hız Optimizasyonu',
    },
  ];

  return (
    <div className="space-y-16 mb-20">
      {/* Why Custom Engineering vs Agency Templates */}
      <section className="bg-[#0A1330] border border-[#E9E4D8]/20 p-7 sm:p-10 space-y-5">
        <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-block">
          {isEn ? 'DESIGNED TO CONVERT' : isAr ? 'تصميم موجه للمبيعات' : 'SATIŞ ODAKLI E-TİCARET WEB TASARIMI'}
        </span>
        <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] leading-[1.0]">
          {isEn
            ? 'Why Custom E-Commerce Web Design Outperforms Generic Templates'
            : isAr
            ? 'لماذا يتفوق تصميم المتاجر المخصص على القوالب الجاهزة؟'
            : 'Neden Hazır Şablon Yerine Özel Tasarım E-Ticaret Sitesi?'}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-sm sm:text-base text-[#A6B2D0] leading-relaxed">
          <p>
            {isEn
              ? 'Most e-commerce stores fail not because of their products, but because slow mobile pages, cluttered product layouts, and multi-step checkouts quietly burn ad spend. When you work with a traditional agency, your project often passes through account managers and generic themes bloated with 15+ conflicting apps.'
              : isAr
              ? 'تفشل معظم المتاجر ليس بسبب جودة المنتجات، بل بسبب بطء التصفح عبر الجوال وتعقيد خطوات الشراء. عند العمل مع مهندس متخصص مباشرة تحصل على كود نظيف وتصميم سريع يرفع العائد على الإعلانات.'
              : 'Birçok e-ticaret sitesi ürünleri kötü olduğu için değil; yavaş açılan mobil sayfalar, karmaşık ürün detay kurgusu ve güven vermeyen ödeme adımları reklam bütçesini erittiği için satış yapamıyor. Klasik bir e-ticaret web tasarım ajansı sürecinde proje aracı hesap yöneticileri ve 15’ten fazla çakışan eklentiyle ağırlaşmış hazır şablonlar arasında sıkışırken, doğrudan mühendisle çalışmak size temiz kod ve ölçülebilir dönüşüm kazandırır.'}
          </p>
          <p>
            {isEn
              ? 'As an Istanbul-based full-stack e-commerce engineer (Softinity), I build every storefront directly on Shopify, İKAS, or WooCommerce—combining conversion-focused UI design with sub-1.2s mobile speed, real-time inventory sync, and Google/AI-ready technical SEO from day one.'
              : isAr
              ? 'بصفتي مهندس تجارة إلكترونية في إسطنبول (Softinity)، أبني متجرك على شوبيفاي أو إيكاس أو ووكومرس بسرعة تحميل أقل من 1.2 ثانية ومزامنة مخزون حية وبنية SEO متكاملة منذ اليوم الأول.'
              : 'İstanbul Fatih merkezli Softinity kurucusu olarak, her e-ticaret sitesi tasarımı projesini Shopify, İKAS veya WooCommerce üzerinde bizzat kodluyorum. Sadece şık görünen bir vitrin değil; 1.1 saniye altı mobil açılış hızına sahip, stok ve kargo operasyonunu otomatikleştiren, Google ve yapay zeka aramalarında rakiplerinin önüne geçen eksiksiz bir satış sistemi teslim ediyorum.'}
          </p>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em]">
            {isEn ? '01 / PROCESS' : isAr ? '01 / خطوات العمل' : '01 / TASARIM VE GELİŞTİRME SÜRECİ'}
          </span>
          <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8]">
            {isEn
              ? 'How Your E-Commerce Store Goes Live in 5 Clear Stages'
              : isAr
              ? 'كيف نطلق متجرك الإلكتروني في 5 مراحل واضحة'
              : '5 Adımda E-Ticaret Web Tasarım Sürecimiz'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {processSteps.map((step) => (
            <div
              key={step.num}
              className="bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F]/70 p-6 flex flex-col gap-3 transition-colors"
            >
              <span className="ss-mono text-xs font-bold text-[#050A1C] bg-[#FF5B1F] px-2.5 py-0.5 w-fit">
                {step.num}
              </span>
              <h3 className="ss-display text-2xl font-black text-[#E9E4D8] leading-tight">
                {step.title}
              </h3>
              <p className="text-[#A6B2D0] text-xs sm:text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Comparison Table: Shopify vs İKAS vs WooCommerce */}
      <section className="bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-flex items-center gap-1.5">
            <Layers size={12} />
            {isEn ? 'PLATFORM COMPARISON' : isAr ? 'مقارنة المنصات' : 'ALTYAPI KARŞILAŞTIRMASI'}
          </span>
          <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8]">
            {isEn
              ? 'Shopify vs. İKAS vs. WooCommerce: Which One Fits Your Store?'
              : isAr
              ? 'شوبيفاي أم إيكاس أم ووكومرس: أيهما يناسب متجرك؟'
              : 'Shopify, İKAS ve WooCommerce Karşılaştırması'}
          </h2>
        </div>

        <div className="overflow-x-auto border border-[#E9E4D8]/20">
          <table className="w-full text-start border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#101C45] text-[#E9E4D8] border-b border-[#E9E4D8]/20">
                <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                  {isEn ? 'Criterion' : isAr ? 'المعيار' : 'Kriter'}
                </th>
                <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                  Shopify
                </th>
                <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                  İKAS
                </th>
                <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                  WooCommerce
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
              <tr className="hover:bg-[#101C45]/60">
                <td className="p-3.5 font-bold text-[#E9E4D8]">
                  {isEn ? 'Best For' : isAr ? 'الأفضل لـ' : 'En Uygun Kullanım'}
                </td>
                <td className="p-3.5">
                  {isEn ? 'Global export, DTC brands & rich app ecosystem' : isAr ? 'التصدير العالمي والبراندات الحديثة' : 'E-ihracat, global marka ve geniş eklenti ekosistemi'}
                </td>
                <td className="p-3.5">
                  {isEn ? 'Turkey domestic market, ultra-fast local CDN' : isAr ? 'السوق التركي وسرعة تحميل فائقة' : 'Türkiye pazarı, sıfır işlem komisyonu ve yerel hız'}
                </td>
                <td className="p-3.5">
                  {isEn ? 'Full self-hosted code control & content-heavy catalogs' : isAr ? 'تحكم كامل بالكود والمحتوى' : 'Tam sunucu sahipliği ve özel WordPress/B2B kurguları'}
                </td>
              </tr>
              <tr className="hover:bg-[#101C45]/60">
                <td className="p-3.5 font-bold text-[#E9E4D8]">
                  {isEn ? 'Mobile Speed (LCP)' : isAr ? 'سرعة الجوال' : 'Mobil Hız (Core Web Vitals)'}
                </td>
                <td className="p-3.5 ss-mono text-[#E9E4D8]">1.0s – 1.4s (Liquid + WebP)</td>
                <td className="p-3.5 ss-mono text-[#E9E4D8]">0.9s – 1.2s (TR Edge CDN)</td>
                <td className="p-3.5 ss-mono text-[#E9E4D8]">1.3s – 1.9s (VPS + Cache)</td>
              </tr>
              <tr className="hover:bg-[#101C45]/60">
                <td className="p-3.5 font-bold text-[#E9E4D8]">
                  {isEn ? 'Turkish Payments & Cargo' : isAr ? 'بوابات الدفع التركية' : 'Yerel Ödeme & Kargo'}
                </td>
                <td className="p-3.5">iyzico, PayTR, Stripe</td>
                <td className="p-3.5">
                  {isEn ? 'Built-in TR POS & local couriers' : isAr ? 'مدمجة بالكامل في تركيا' : 'Yerleşik iyzico/PayTR ve tüm yerli kargolar'}
                </td>
                <td className="p-3.5">iyzico, PayTR, Param, tüm bankalar</td>
              </tr>
              <tr className="hover:bg-[#101C45]/60">
                <td className="p-3.5 font-bold text-[#E9E4D8]">
                  {isEn ? 'Technical SEO & Schema' : isAr ? 'السيو التقني' : 'Teknik SEO & Schema'}
                </td>
                <td className="p-3.5">
                  {isEn ? 'Strong with custom Liquid JSON-LD' : isAr ? 'قوي مع تخصيص Liquid JSON-LD' : 'Özel Liquid şema ile çok güçlü'}
                </td>
                <td className="p-3.5">
                  {isEn ? 'Clean URLs & native TR SEO controls' : isAr ? 'روابط نظيفة وإعدادات SEO مرنة' : 'Temiz URL yapısı ve yüksek hız avantajı'}
                </td>
                <td className="p-3.5">
                  {isEn ? 'Unlimited URL & schema customization' : isAr ? 'مرونة غير محدودة في الروابط والسيو' : 'Sınırsız URL ve yapısal veri kontrolü'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Transparent Packages & Pricing */}
      <section className="space-y-6">
        <div className="space-y-2">
          <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em]">
            {isEn ? '02 / PRICING & PACKAGES' : isAr ? '02 / الباقات والأسعار' : '02 / FİYAT ARALIĞI VE PAKET MANTIĞI'}
          </span>
          <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8]">
            {isEn
              ? 'E-Commerce Web Design Packages & Transparent Investment'
              : isAr
              ? 'باقات تصميم المتاجر الإلكترونية والأسعار الشفافة'
              : 'E-Ticaret Sitesi Tasarım Paketleri ve Bütçe Aralıkları'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`bg-[#0A1330] border ${
                pkg.featured ? 'border-[#FF5B1F]' : 'border-[#E9E4D8]/20'
              } p-6 sm:p-7 flex flex-col justify-between gap-6`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-[#E9E4D8]/15 pb-3">
                  <h3 className="ss-display text-2xl font-black text-[#E9E4D8]">{pkg.name}</h3>
                  <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase">{pkg.timeline}</span>
                </div>
                <div className="ss-mono text-lg sm:text-xl font-bold text-[#FF5B1F]">{pkg.price}</div>
                <p className="text-xs text-[#A6B2D0] leading-relaxed">{pkg.ideal}</p>
                <ul className="space-y-2.5 pt-2">
                  {pkg.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#E9E4D8]/90">
                      <span className="w-4 h-4 bg-[#FF5B1F]/15 border border-[#FF5B1F]/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={10} className="text-[#FF5B1F]" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`https://wa.me/905394611684?text=${encodeURIComponent(
                  isEn
                    ? `Hi Samer, I would like a quote for the ${pkg.name} (${pkg.price}) e-commerce web design package.`
                    : isAr
                    ? `مرحباً سامر، أود الحصول على عرض سعر لباقة ${pkg.name} (${pkg.price}).`
                    : `Merhaba Samer, ${pkg.name} (${pkg.price}) e-ticaret web tasarım paketi için teklif almak istiyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pkg.featured ? 'ss-btn-primary' : 'ss-btn-ghost'} w-full py-3 text-xs justify-center`}
              >
                <span>{isEn ? 'Request Proposal' : isAr ? 'اطلب عرض سعر' : 'Bu Paket İçin Teklif Al'}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Live Case Results */}
      <section className="bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em] inline-flex items-center gap-1.5">
              <Gauge size={12} />
              {isEn ? '03 / VERIFIED CLIENT RESULTS' : isAr ? '03 / نتائج عملاء موثقة' : '03 / REFERANSLAR VE ÖLÇÜLEBİLİR SONUÇLAR'}
            </span>
            <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8]">
              {isEn ? 'Live Storefronts Built & Optimized' : isAr ? 'متاجر حية تم بناؤها وتحسينها' : 'Canlı E-Ticaret Referansları ve Vaka Sonuçları'}
            </h2>
          </div>
          <Link
            to={getLocalizedPath('/basari-hikayeleri', lang)}
            className="ss-btn-ghost px-4 py-2 text-xs"
          >
            <span>{isEn ? 'All Case Studies' : isAr ? 'كل قصص النجاح' : 'Tüm Vaka Analizleri'}</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#101C45] border border-[#E9E4D8]/15 p-5 space-y-2">
            <span className="ss-mono text-2xl font-black text-[#FF5B1F] block">+%35 CR</span>
            <h3 className="ss-display text-xl font-black text-[#E9E4D8]">AIO Coffee — Shopify</h3>
            <p className="text-xs text-[#A6B2D0] leading-relaxed">
              {isEn
                ? 'Mobile checkout redesign and speed optimization cut friction and lifted conversion rate by 35%.'
                : isAr
                ? 'إعادة تصميم الدفع عبر الجوال وتحسين السرعة رفع معدل التحويل بنسبة 35%.'
                : 'Mobil ödeme akışı sadeleştirmesi ve hız optimizasyonu ile dönüşüm oranında %35 artış.'}
            </p>
          </div>
          <div className="bg-[#101C45] border border-[#E9E4D8]/15 p-5 space-y-2">
            <span className="ss-mono text-2xl font-black text-[#FF5B1F] block">1.1s / 98</span>
            <h3 className="ss-display text-xl font-black text-[#E9E4D8]">Nourla — React / E-Ticaret</h3>
            <p className="text-xs text-[#A6B2D0] leading-relaxed">
              {isEn
                ? 'Modern mobile-first architecture and WebP asset pipeline achieved 1.1s load time and 98/100 score.'
                : isAr
                ? 'بنية حديثة للهاتف وضغط صور WebP حققت سرعة تحميل 1.1 ثانية ومؤشر 98/100.'
                : 'Mobil öncelikli modern mimari ve WebP görsel hattı ile 1.1 saniye açılış ve 98/100 performans skoru.'}
            </p>
          </div>
          <div className="bg-[#101C45] border border-[#E9E4D8]/15 p-5 space-y-2">
            <span className="ss-mono text-2xl font-black text-[#FF5B1F] block">%0 HATA</span>
            <h3 className="ss-display text-xl font-black text-[#E9E4D8]">Taam Club & Çok Kanallı Stok</h3>
            <p className="text-xs text-[#A6B2D0] leading-relaxed">
              {isEn
                ? 'Real-time multi-branch order orchestration and automated Shopify–Trendyol inventory sync with zero oversells.'
                : isAr
                ? 'أتمتة كاملة للطلبات متعددة الفروع ومزامنة المخزون بين شوبيفاي وترينديول بصفر أخطاء.'
                : 'Çok şubeli sipariş akışı ve Shopify–Trendyol anlık stok senkronizasyonuyla sıfır manuel hata.'}
            </p>
          </div>
        </div>
      </section>

      {/* Related Pillar Blog Guides (Internal Linking) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <BookOpen size={18} className="text-[#FF5B1F]" />
          <h2 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8]">
            {isEn
              ? 'Essential E-Commerce Architecture & Conversion Guides'
              : isAr
              ? 'أدلة أساسية حول تصميم المتاجر وزيادة المبيعات'
              : 'İlgili E-Ticaret Web Tasarım & Dönüşüm Rehberleri'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {relatedGuides.map((g) => (
            <Link
              key={g.to}
              to={getLocalizedPath(g.to, lang)}
              className="group bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F] p-5 flex items-center justify-between gap-4 transition-colors"
            >
              <div className="space-y-1.5">
                <span className="ss-mono text-[10px] font-bold text-[#FF5B1F] uppercase tracking-wider">
                  {g.tag}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors">
                  {g.title}
                </h3>
              </div>
              <ArrowUpRight size={16} className="text-[#A6B2D0] group-hover:text-[#FF5B1F] flex-shrink-0" />
            </Link>
          ))}
        </div>

        <div className="bg-[#101C45] border border-[#FF5B1F]/50 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck size={20} className="text-[#FF5B1F] flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="ss-display text-xl font-black text-[#E9E4D8]">
                {isEn
                  ? 'Need Technical Setup Only or Full Conversion Redesign?'
                  : isAr
                  ? 'هل تحتاج إعداداً تقنياً أم تصميماً شاملاً لمتجرك؟'
                  : 'Projenize Özel Ücretsiz Altyapı ve Tasarım Yol Haritası Alın'}
              </h3>
              <p className="text-xs text-[#A6B2D0] mt-1">
                {isEn
                  ? 'Compare with our turnkey store setup or conversion optimization services.'
                  : isAr
                  ? 'تواصل مباشرة عبر واتساب أو نموذج التواصل للحصول على تحليل مجاني.'
                  : 'Sadece kurulum için E-Ticaret Site Kurulumu veya mevcut mağazanız için Dönüşüm Optimizasyonu sayfalarımızı da inceleyebilirsiniz.'}
              </p>
            </div>
          </div>
          <Link
            to={getLocalizedPath('/iletisim?service=e-ticaret-web-tasarim', lang)}
            className="ss-btn-primary px-5 py-3 text-xs whitespace-nowrap"
          >
            <span>{isEn ? 'Free Store Audit' : isAr ? 'تحليل مجاني' : 'Ücretsiz Analiz Al'}</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
