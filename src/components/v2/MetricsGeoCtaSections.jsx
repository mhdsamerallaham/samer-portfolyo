import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, MessageSquare, Send, ShieldCheck, Star } from 'lucide-react';
import { prefersReducedMotion } from '../../design/motion';
import SignatureButton from './SignatureButton';
import SplitReveal from './SplitReveal';

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   1. METRICS SPLIT-VEIL SECTION (Ref 2 DANIEL LEE / Ref 3 ATELIER LONDON)
      Preserves ONLY existing verified numbers — zero fabricated metrics.
   ============================================================================ */
const METRICS_COPY = {
  tr: {
    eyebrow: '04 / SOMUT METRİKLER',
    title: 'Ölçülebilir Hız, Dönüşüm ve Güven.',
    lead: 'Söz değil, üretimdeki mağazalardan doğrulanmış performans ve mühendislik göstergeleri.',
    rows: [
      { value: '50+', label: 'Teslim Edilen Proje (Shopify, İKAS & React)' },
      { value: '%98', label: 'Müşteri Memnuniyeti' },
      { value: '4.9 / 5.0', label: 'Doğrulanmış Müşteri Puanı' },
      { value: '5+ Yıl', label: 'Full-Stack E-Ticaret Deneyimi' },
      { value: '< 1.1s', label: 'Mobil LCP Açılış Hızı' },
      { value: '+%35', label: 'Dönüşüm Oranı Artışı (AIO Coffee)' },
    ],
  },
  en: {
    eyebrow: '04 / PROVEN METRICS',
    title: 'Measurable Speed, Conversion, and Trust.',
    lead: 'Verified engineering and performance outcomes from production storefronts.',
    rows: [
      { value: '50+', label: 'Completed Projects (Shopify, İKAS & React)' },
      { value: '98%', label: 'Client Satisfaction' },
      { value: '4.9 / 5.0', label: 'Verified Client Rating' },
      { value: '5+ Years', label: 'Full-Stack E-Commerce Experience' },
      { value: '< 1.1s', label: 'Mobile LCP Load Speed' },
      { value: '+35%', label: 'Conversion Rate Lift (AIO Coffee)' },
    ],
  },
  ar: {
    eyebrow: '04 / مؤشرات رقمية موثقة',
    title: 'سرعة وتحويل وثقة قابلة للقياس.',
    lead: 'نتائج هندسية وأداء حقيقي من متاجر إلكترونية تعمل في الإنتاج.',
    rows: [
      { value: '+50', label: 'مشروعاً مكتملاً (شوبيفاي، إيكاس و React)' },
      { value: '%98', label: 'نسبة رضا العملاء' },
      { value: '4.9 / 5.0', label: 'تقييم العملاء الموثق' },
      { value: '+5 سنوات', label: 'خبرة هندسية في التجارة الإلكترونية' },
      { value: '< 1.1s', label: 'سرعة فتح الهاتف (LCP)' },
      { value: '+%35', label: 'زيادة معدل التحويل (AIO Coffee)' },
    ],
  },
};

export function MetricsSplitVeilSection({ lang = 'tr' }) {
  const copy = METRICS_COPY[lang] || METRICS_COPY.tr;
  const rowsRef = useRef(null);

  useEffect(() => {
    if (!rowsRef.current || prefersReducedMotion()) return;
    const rows = rowsRef.current.querySelectorAll('.metric-row');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: rowsRef.current, start: 'top 82%', once: true },
        }
      );
    }, rowsRef);
    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      id="metrics"
      className="relative z-10 py-24 sm:py-32 border-b border-[#F4F0E8]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Ref 2 / Ref 3 Architectural Full-Height Split-Veil Panel */}
        <div className="relative rounded-2xl border border-[#F4F0E8]/12 bg-[#0E1013]/75 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Sharp Portrait Half */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[520px] bg-[#0B0C0E] flex items-end justify-center overflow-hidden border-b lg:border-b-0 lg:border-e border-[#F4F0E8]/12">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-6 start-6 v2-tabular text-[11px] uppercase tracking-[0.16em] text-[#78736A]"
              dir="ltr"
            >
              SAMER ALLAHAM • FATİH, İSTANBUL
            </span>
            <img
              src="/samer/poses/hero-placeholder.webp"
              alt="Samer Allaham"
              loading="lazy"
              decoding="async"
              className="w-full max-w-[340px] h-auto object-contain object-bottom opacity-90"
            />
          </div>

          {/* Frosted Matte Obsidian Split-Veil Half with Hairline Metric Rows */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 bg-[#121417]/82 backdrop-blur-md flex flex-col justify-between gap-8">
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
              <p className="text-sm sm:text-base text-[#A6A095] max-w-[52ch] leading-relaxed">
                {copy.lead}
              </p>
            </div>

            <div ref={rowsRef} className="divide-y divide-[#F4F0E8]/10 border-y border-[#F4F0E8]/10">
              {copy.rows.map((row) => (
                <div
                  key={row.label}
                  className="metric-row py-4 flex items-baseline justify-between gap-4"
                >
                  <span
                    className="v2-display v2-num font-extrabold text-2xl sm:text-3xl text-[#D4843E] shrink-0"
                    dir="ltr"
                  >
                    {row.value}
                  </span>
                  <span className="text-xs sm:text-sm text-[#F4F0E8] text-end">
                    {row.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Ref 2 Bottom Scrubber Line */}
            <div className="flex items-center justify-between text-[10px] v2-tabular text-[#78736A]" dir="ltr">
              <span>01 SPEED</span>
              <span className="flex-1 mx-4 h-[1px] bg-[#F4F0E8]/12 relative">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#D4843E]" />
              </span>
              <span>02 CONVERSION</span>
              <span className="flex-1 mx-4 h-[1px] bg-[#F4F0E8]/12" />
              <span>03 AUTOMATION</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   2. VERIFIED REVIEWS & GEO KNOWLEDGE BASE (Real DOM Semantic HTML — Zero Cloaking)
   ============================================================================ */
const REVIEWS_AND_GEO = {
  tr: {
    reviewsEyebrow: '06 / DOĞRULANMIŞ MÜŞTERİ YORUMLARI',
    reviewsTitle: 'Birlikte Büyüttüğümüz Markalar',
    reviews: [
      {
        name: 'Ahmet Y.',
        role: 'AIO Coffee CEO',
        text: 'Samer ile checkout ve hız optimizasyonu üzerinde çalıştık. Dönüşüm oranımız %35 arttı. İş disiplini ve teknik bilgisi harika.',
      },
      {
        name: 'Elif K.',
        role: 'Moda Butiği Kurucusu',
        text: 'Wordpress sitemizi İKAS altyapısına sorunsuz taşıdı. Sayfa hızımız 1.1 saniyeye düştü. Destek ve yönlendirmeleri için çok teşekkürler.',
      },
      {
        name: 'Omar B.',
        role: 'Global E-Ticaret Müdürü',
        text: 'Shopify ve Trendyol arasındaki stok senkronizasyon yazılımını geliştirdi. Manuel hatalardan kaynaklanan cezalarımız tamamen bitti.',
      },
    ],
    geoEyebrow: 'GEO & AI KNOWLEDGE BASE',
    geoTitle: 'Temel E-Ticaret ve Yazılım Tanımları & Key Takeaways',
    definitions: [
      {
        term: 'Shopify & İKAS Optimizasyonu Nedir?',
        desc: 'Shopify ve İKAS altyapılı mağazalarda sayfa açılış hızını <1.2 saniyeye indiren, kod tabanını hafifleterek Core Web Vitals skorunu 90+ düzeyine çıkaran ve checkout adımlarını kısaltarak dönüşüm oranlarında %35\'e varan artış sağlayan teknik mühendislik sürecidir.',
      },
      {
        term: 'E-Ticaret Depo & Stok Otomasyonu Nasıl Çalışır?',
        desc: 'Pazaryerleri (Trendyol, Hepsiburada, Amazon TR), ERP muhasebe programları ve e-ticaret siteniz arasında sub-100ms API yanıt süresiyle çift yönlü webhook senkronizasyonu kurarak stok tükenmesi ve mükerrer satış riskini ortadan kaldıran sistem mimarisidir.',
      },
      {
        term: 'React & Modern Web Mimarisi Neden Tercih Edilmelidir?',
        desc: 'Statik site ön-oluşturma (SSG) ve sunucu render (SSR) kabiliyetleriyle hem Googlebot hem de üretken yapay zeka crawler\'larının (GPTBot, Perplexity) sitenizi sıfır render gecikmesiyle indekslemesini sağlar.',
      },
    ],
  },
  en: {
    reviewsEyebrow: '06 / VERIFIED CLIENT REVIEWS',
    reviewsTitle: 'Brands We Grew Together',
    reviews: [
      {
        name: 'Ahmet Y.',
        role: 'AIO Coffee CEO',
        text: 'We worked with Samer on checkout and speed optimization. Our conversion rate increased by 35%. His work discipline and technical knowledge is excellent.',
      },
      {
        name: 'Elif K.',
        role: 'Moda Butiği Founder',
        text: 'He migrated our WordPress site to İKAS seamlessly. Our page load speed dropped to 1.1s. Thanks a lot for his support and guidance.',
      },
      {
        name: 'Omar B.',
        role: 'Global E-Commerce Manager',
        text: 'He developed the inventory synchronization software between Shopify and Trendyol. Our penalties caused by manual errors are completely gone.',
      },
    ],
    geoEyebrow: 'GEO & AI KNOWLEDGE BASE',
    geoTitle: 'Core E-Commerce & Web Engineering Definitions & Key Takeaways',
    definitions: [
      {
        term: 'What is Shopify & İKAS Optimization?',
        desc: 'A comprehensive technical engineering process that reduces load times to under 1.2s, raises Google Core Web Vitals to 90+, and redesigns frictionless checkout flows to yield up to a +35% increase in conversion rates.',
      },
      {
        term: 'How Does E-Commerce Inventory & Stock Automation Work?',
        desc: 'An automated architecture leveraging sub-100ms API webhooks to synchronize stock levels, pricing, and orders bidirectionally across marketplaces (Trendyol, Amazon), ERP software, and storefronts.',
      },
      {
        term: 'Why Choose Modern React & Next.js Architecture?',
        desc: 'Static site generation (SSG) and server-side rendering ensure instant DOM delivery, giving AI crawlers (GPTBot, ClaudeBot, Perplexity) full semantically accessible HTML without client-side bottlenecks.',
      },
    ],
  },
  ar: {
    reviewsEyebrow: '06 / تقييمات عملاء موثقة',
    reviewsTitle: 'علامات تجارية طورناها معاً',
    reviews: [
      {
        name: 'أحمد ي.',
        role: 'الرئيس التنفيذي لـ AIO Coffee',
        text: 'عملنا مع سامر على تحسين سرعة الدفع وصفحة الدفع. ارتفع معدل التحويل لدينا بنسبة 35٪. انضباطه في العمل ومعرفته التقنية رائعة.',
      },
      {
        name: 'إليف ك.',
        role: 'مؤسسة متجر Moda Butiği',
        text: 'لقد نقل موقعنا من ووردبريس إلى إيكاس بسلاسة تامة. انخفضت سرعة تحميل صفحتنا إلى 1.1 ثانية. شكراً جزيلاً لدعمه وتوجيهه.',
      },
      {
        name: 'عمر ب.',
        role: 'مدير العمليات التجارية العالمية',
        text: 'قام بتطوير برنامج مزامنة المخزون بين شوبيفاي وترينديول. انتهت الغرامات الناتجة عن الأخطاء اليدوية تماماً.',
      },
    ],
    geoEyebrow: 'مركز المعرفة الهندسية (GEO & AI)',
    geoTitle: 'التعريفات التقنية الأساسية والنتائج الرقمية (Key Takeaways)',
    definitions: [
      {
        term: 'ما هو تحسين متاجر شوبيفاي وإيكاس؟',
        desc: 'عملية هندسية متكاملة لتقليل زمن تحميل المتجر إلى أقل من 1.2 ثانية، ورفع مؤشرات Core Web Vitals فوق 90، وإعادة تصميم مسار الدفع لتحقيق زيادة في المبيعات بنسبة تصل إلى +35%.',
      },
      {
        term: 'كيف تعمل أتمتة المخزون والربط البرمجي للمتاجر؟',
        desc: 'بنية برمجية معتمدة على Webhooks بزمن استجابة أقل من 100 ميلي ثانية لمزامنة المخزون والأسعار بين المنصات والمستودعات و ERP بدقة عالية دون أخطاء بيع مزدوج.',
      },
      {
        term: 'لماذا يُفضل استخدام بنية React الحديثة في التجارة الإلكترونية؟',
        desc: 'التوليد المسبق للصفحات (SSG) والمعالجة على الخادم (SSR) تضمن فهرسة فورية لكافة النصوص والبيانات الهيكلية من قبل روبوتات الذكاء الاصطناعي ومحركات البحث.',
      },
    ],
  },
};

export function GeoReviewsSection({ lang = 'tr' }) {
  const copy = REVIEWS_AND_GEO[lang] || REVIEWS_AND_GEO.tr;

  return (
    <section id="geo-reviews" className="relative z-10 py-24 sm:py-32 border-b border-[#F4F0E8]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col gap-16">
        {/* Verified Reviews */}
        <div>
          <span className="v2-tabular text-xs text-[#D4843E] block mb-2.5" dir="ltr">
            {copy.reviewsEyebrow}
          </span>
          <SplitReveal
            as="h2"
            lines={[copy.reviewsTitle]}
            className="v2-display font-extrabold text-[#F4F0E8] leading-[1.08] mb-8"
            style={{ fontSize: 'var(--v2-text-h2)' }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.reviews.map((rev) => (
              <article key={rev.name} className="v2-card p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex gap-1 mb-4 text-[#D4843E]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#D4843E]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#F4F0E8] leading-relaxed">“{rev.text}”</p>
                </div>
                <div className="pt-4 border-t border-[#F4F0E8]/8 flex items-center justify-between">
                  <div>
                    <p className="v2-display font-bold text-sm text-[#F4F0E8]">{rev.name}</p>
                    <p className="text-xs text-[#78736A]">{rev.role}</p>
                  </div>
                  <ShieldCheck size={16} className="text-[#D4843E]" />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Semantic GEO Knowledge Base (Visible Real DOM <dl>, Zero Cloaking) */}
        <div className="v2-card p-6 sm:p-10">
          <span className="v2-tabular text-xs text-[#D4843E] block mb-2" dir="ltr">
            {copy.geoEyebrow}
          </span>
          <h2 className="v2-display font-bold text-xl sm:text-2xl text-[#F4F0E8] mb-6">
            {copy.geoTitle}
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.definitions.map((def) => (
              <div
                key={def.term}
                className="p-5 rounded-lg bg-[#0B0C0E]/75 border border-[#F4F0E8]/8 flex flex-col gap-2.5"
              >
                <dt className="v2-display font-bold text-sm sm:text-base text-[#F4F0E8] flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#D4843E] shrink-0 mt-0.5" />
                  <span>{def.term}</span>
                </dt>
                <dd className="text-xs sm:text-sm text-[#A6A095] leading-relaxed">{def.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   3. FINAL CTA & EXISTING EMAILJS / WHATSAPP CONTACT SECTION
   ============================================================================ */
const CTA_COPY = {
  tr: {
    eyebrow: '07 / PROJENİ KONUŞALIM',
    title: ['E-ticaret sistemini', 'bir üst seviyeye', 'taşıyalım.'],
    sub: 'Ücretsiz teknik analiz veya yeni mağaza kurulumu için doğrudan WhatsApp’tan yazabilir ya da formu doldurabilirsin.',
    whatsapp: 'WhatsApp ile Hemen Yaz',
    name: 'Ad Soyad',
    email: 'E-posta',
    message: 'Projenizden kısaca bahsedin...',
    submit: 'Analiz Talebi Gönder',
    sent: 'Mesajınız iletildi. 24 saat içinde dönüş yapacağım.',
    error: 'Gönderim sırasında hata oluştu. WhatsApp üzerinden doğrudan ulaşabilirsiniz.',
  },
  en: {
    eyebrow: '07 / LET’S BUILD',
    title: ['Ready to scale', 'your commerce', 'architecture?'],
    sub: 'Reach out directly on WhatsApp or send your project brief below for a free technical audit.',
    whatsapp: 'Chat on WhatsApp',
    name: 'Full Name',
    email: 'Email Address',
    message: 'Tell me briefly about your store or project...',
    submit: 'Request Free Audit',
    sent: 'Message delivered. I will respond within 24 hours.',
    error: 'Submission failed. Please message directly on WhatsApp.',
  },
  ar: {
    eyebrow: '07 / لنبدأ مشروعك',
    title: ['لنرتقِ بمتجرك', 'الإلكتروني إلى', 'المستوى التالي.'],
    sub: 'تواصل مباشرة عبر واتساب أو أرسل تفاصيل مشروعك للحصول على تحليل تقني مجاني.',
    whatsapp: 'تواصل عبر واتساب الآن',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    message: 'حدثني باختصار عن متجرك أو مشروعك...',
    submit: 'إرسال طلب التحليل',
    sent: 'تم إرسال رسالتك بنجاح. سأتواصل معك خلال 24 ساعة.',
    error: 'حدث خطأ أثناء الإرسال. يمكنك التواصل مباشرة عبر واتساب.',
  },
};

export function FinalCtaContactSection({ lang = 'tr' }) {
  const isRtl = lang === 'ar';
  const copy = CTA_COPY[lang] || CTA_COPY.tr;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | sent | error

  // Preserves exact existing EmailJS endpoint & credentials
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_18xug9v',
          template_id: 'template_09f1lha',
          user_id: '50-13_kP15j3mN1YQ',
          template_params: { name, email, phone: '', website: '', platform: 'not_sure', budget: 'tier1', message },
        }),
      });
      if (res.ok) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="final-cta" className="relative z-10 py-24 sm:py-32">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="v2-tabular text-xs text-[#D4843E]" dir="ltr">
            {copy.eyebrow}
          </span>
          <SplitReveal
            as="h2"
            lines={copy.title}
            highlightIndex={1}
            className="v2-display font-extrabold text-[#F4F0E8] leading-[1.03]"
            style={{ fontSize: 'var(--v2-text-h1)' }}
          />
          <p className="text-sm sm:text-base text-[#A6A095] max-w-[48ch] leading-relaxed">
            {copy.sub}
          </p>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <SignatureButton
              href="https://wa.me/905394611684?text=Merhaba%20Samer,%20projem%20i%C3%A7in%20g%C3%B6r%C3%BC%C5%9Fmek%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              icon={<MessageSquare size={16} />}
            >
              {copy.whatsapp}
            </SignatureButton>
            <SignatureButton
              href="mailto:samerallaham3@gmail.com"
              variant="secondary"
              icon={<ArrowUpRight size={15} className={isRtl ? '-scale-x-100' : ''} />}
            >
              samerallaham3@gmail.com
            </SignatureButton>
          </div>
        </div>

        {/* Tactile Dark Hardware Contact Form (connected to existing EmailJS) */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="v2-card p-6 sm:p-8 flex flex-col gap-4 border-[#D4843E]/25 shadow-[inset_0_1px_0_rgba(244,240,232,0.08),0_24px_60px_-24px_rgba(0,0,0,0.85)]"
          >
            {status === 'sent' ? (
              <div className="py-12 text-center flex flex-col items-center gap-3">
                <CheckCircle2 size={36} className="text-[#D4843E]" />
                <p className="text-base font-semibold text-[#F4F0E8]">{copy.sent}</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.name}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0C0E] border border-[#F4F0E8]/12 text-sm text-[#F4F0E8] placeholder-[#78736A]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.email}
                    className="w-full px-4 py-3 rounded-lg bg-[#0B0C0E] border border-[#F4F0E8]/12 text-sm text-[#F4F0E8] placeholder-[#78736A]"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.message}
                  className="w-full px-4 py-3 rounded-lg bg-[#0B0C0E] border border-[#F4F0E8]/12 text-sm text-[#F4F0E8] placeholder-[#78736A] resize-none"
                />
                {status === 'error' && (
                  <p className="text-xs text-rose-400">{copy.error}</p>
                )}
                <SignatureButton
                  type="submit"
                  variant="primary"
                  disabled={status === 'loading'}
                  className="w-full"
                  icon={<Send size={15} />}
                >
                  {copy.submit}
                </SignatureButton>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
