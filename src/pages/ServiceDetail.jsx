import { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, Award, ArrowUpRight, ChevronRight, BookOpen } from 'lucide-react';
import SEO from '../components/SEO';
import FAQ from '../components/FAQ';
import ServiceCard from '../components/ServiceCard';
import SampleWorksGallery from '../components/SampleWorksGallery';
import EcommerceWebDesignContent from '../components/EcommerceWebDesignContent';
import FatihLocalSection from '../components/FatihLocalSection';
import { getLocalizedPath } from '../utils/navigation';

const routeToKeyMap = {
  // Turkish
  '/web-tasarim': 'web-tasarim',
  '/istanbul-web-tasarim': 'istanbul-web-tasarim',
  '/fatih-web-tasarim': 'fatih-web-tasarim',
  '/e-ticaret-web-tasarim': 'e-ticaret-web-tasarim',
  '/eticaret-site-kurulumu': 'site-kurulumu',
  '/eticaret-optimizasyon': 'optimizasyon',
  '/urun-gorsel-ve-icerik': 'urun-gorsel',
  '/stok-ve-depo-sistemi': 'stok-depo',
  '/aylik-yonetim': 'aylik-yonetim',
  '/web-sitesi-gelistirme': 'web-gelistirme',
  '/ozel-yazilim-gelistirme': 'ozel-yazilim',
  '/yapay-zeka-cozumleri': 'yapay-zeka',
  '/hizmetler/geo-yapay-zeka-optimizasyonu': 'geo-optimizasyon',
  '/geo-yapay-zeka-optimizasyonu': 'geo-optimizasyon',

  // English
  '/en/web-design': 'web-tasarim',
  '/en/istanbul-web-design': 'istanbul-web-tasarim',
  '/en/fatih-web-design': 'fatih-web-tasarim',
  '/en/ecommerce-web-design': 'e-ticaret-web-tasarim',
  '/en/ecommerce-setup': 'site-kurulumu',
  '/en/ecommerce-optimization': 'optimizasyon',
  '/en/product-visuals-content': 'urun-gorsel',
  '/en/inventory-stock-automation': 'stok-depo',
  '/en/monthly-management': 'aylik-yonetim',
  '/en/web-development': 'web-gelistirme',
  '/en/custom-software': 'ozel-yazilim',
  '/en/ai-solutions': 'yapay-zeka',
  '/en/services/generative-engine-optimization': 'geo-optimizasyon',
  '/en/generative-engine-optimization': 'geo-optimizasyon',

  // Arabic
  '/ar/web-design': 'web-tasarim',
  '/ar/istanbul-web-design': 'istanbul-web-tasarim',
  '/ar/fatih-web-design': 'fatih-web-tasarim',
  '/ar/ecommerce-web-design': 'e-ticaret-web-tasarim',
  '/ar/shopify-setup-turkey': 'site-kurulumu',
  '/ar/ecommerce-optimization': 'optimizasyon',
  '/ar/product-content-ai': 'urun-gorsel',
  '/ar/stock-inventory-system': 'stok-depo',
  '/ar/monthly-ecommerce-management': 'aylik-yonetim',
  '/ar/web-development': 'web-gelistirme',
  '/ar/custom-software': 'ozel-yazilim',
  '/ar/ai-solutions': 'yapay-zeka',
  '/ar/services/generative-engine-optimization': 'geo-optimizasyon',
  '/ar/generative-engine-optimization': 'geo-optimizasyon',
};

export default function ServiceDetail() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const location = useLocation();
  const navigate = useNavigate();
  const [serviceKey, setServiceKey] = useState(null);

  useEffect(() => {
    const key = routeToKeyMap[location.pathname];
    if (key) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setServiceKey(key);
      window.scrollTo(0, 0);
    } else {
      navigate('/hizmetler');
    }
  }, [location.pathname, navigate]);

  if (!serviceKey) return null;

  const data = t(`services.items.${serviceKey}`, { returnObjects: true });
  if (!data || typeof data === 'string' || !Array.isArray(data.features)) return null;

  return (
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
      {/* Dynamic SEO configuration */}
      <SEO
        title={data.title}
        description={data.desc}
        keywords={`${data.title.toLowerCase()}, shopify site kurma, ikas e ticaret sitesi, e ticaret danışmanlığı`}
        faqItems={data.faqs}
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Visible Breadcrumb Navigation (matches BreadcrumbList JSON-LD) */}
        <nav aria-label="Breadcrumb" className="ss-mono flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#A6B2D0] mb-6">
          <Link to={getLocalizedPath('/', lang)} className="hover:text-[#FF5B1F] transition-colors">
            {t('nav.home')}
          </Link>
          <ChevronRight size={13} className={`text-[#E9E4D8]/30 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          <Link to={getLocalizedPath('/hizmetler', lang)} className="hover:text-[#FF5B1F] transition-colors">
            {t('nav.services')}
          </Link>
          <ChevronRight size={13} className={`text-[#E9E4D8]/30 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          <span className="text-[#FF5B1F] font-bold truncate max-w-[260px] sm:max-w-md">{data.title}</span>
        </nav>

        {/* Back Link */}
        <Link
          to={getLocalizedPath('/hizmetler', lang)}
          className="ss-mono inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase text-[#A6B2D0] hover:text-[#FF5B1F] mb-10 transition-colors"
        >
          <ArrowLeft size={14} className={lang === 'ar' ? 'rotate-180' : ''} />
          <span>
            {lang === 'tr' ? 'HİZMETLERE DÖN' : lang === 'ar' ? 'العودة إلى الخدمات' : 'BACK TO SERVICES'}
          </span>
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[#E9E4D8]/20 mb-16 items-start">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="ss-mono px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[11px] font-bold text-[#FF5B1F] uppercase tracking-[0.16em]">
                {data.badge}
              </span>
              <span className="ss-mono px-3 py-1 bg-[#101C45] border border-[#E9E4D8]/25 text-xs font-bold text-[#E9E4D8]">
                {data.price}
              </span>
            </div>
            <h1 className="ss-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#E9E4D8] tracking-tight leading-[0.95]">
              {data.title}
            </h1>
            <p className="text-[#A6B2D0] text-base md:text-lg leading-relaxed max-w-2xl">
              {data.desc}
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#0A1330] border border-[#FF5B1F]/60 p-6 sm:p-7 flex flex-col gap-5 w-full mt-2 lg:mt-0">
            <h3 className="ss-mono font-bold text-[11px] text-[#FF5B1F] uppercase tracking-[0.18em] pb-3 border-b border-[#E9E4D8]/15">
              {lang === 'tr' ? 'PAKET İÇERİĞİ' : lang === 'ar' ? 'محتويات الباقة' : 'PACKAGE DELIVERABLES'}
            </h3>
            <ul className="flex flex-col gap-3">
              {data.features.map((feature, i) => (
                <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-[#E9E4D8]/90 leading-relaxed">
                  <span className="w-4 h-4 bg-[#FF5B1F]/15 border border-[#FF5B1F]/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={10} className="text-[#FF5B1F]" strokeWidth={3} />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/905394611684?text=${encodeURIComponent(
                t('services.cta_whatsapp_msg', { service: data.title })
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ss-btn-primary w-full py-3.5 px-5 text-center text-xs justify-center mt-2"
            >
              <span>
                {lang === 'tr'
                  ? 'TEKLİF AL / İLETİŞİME GEÇ'
                  : lang === 'ar'
                  ? 'احصل على عرض سعر'
                  : 'GET QUOTE / CONNECT'}
              </span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* Structured AI & Search Engine Optimization Sections */}
        {data.ai_desc && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Question 1 */}
              <div className="flex flex-col gap-3 bg-[#0A1330] border border-[#E9E4D8]/20 p-6">
                <h3 className="ss-display text-xl sm:text-2xl font-black text-[#E9E4D8] flex items-center gap-3">
                  <span className="ss-mono text-xs font-bold text-[#050A1C] bg-[#FF5B1F] px-2 py-0.5">
                    01
                  </span>
                  {lang === 'tr' ? 'Bu Hizmet Nedir?' : lang === 'ar' ? 'ما هي هذه الخدمة؟' : 'What is this Service?'}
                </h3>
                <p className="text-[#A6B2D0] text-sm leading-relaxed">{data.ai_desc.definition}</p>
              </div>

              {/* Question 2 */}
              <div className="flex flex-col gap-3 bg-[#0A1330] border border-[#E9E4D8]/20 p-6">
                <h3 className="ss-display text-xl sm:text-2xl font-black text-[#E9E4D8] flex items-center gap-3">
                  <span className="ss-mono text-xs font-bold text-[#050A1C] bg-[#FF5B1F] px-2 py-0.5">
                    02
                  </span>
                  {lang === 'tr' ? 'Bu Hizmet Kimler İçin?' : lang === 'ar' ? 'لمن هذه الخدمة؟' : 'Who is it For?'}
                </h3>
                <p className="text-[#A6B2D0] text-sm leading-relaxed">{data.ai_desc.for_whom}</p>
              </div>

              {/* Question 3 */}
              <div className="flex flex-col gap-3 bg-[#0A1330] border border-[#E9E4D8]/20 p-6">
                <h3 className="ss-display text-xl sm:text-2xl font-black text-[#E9E4D8] flex items-center gap-3">
                  <span className="ss-mono text-xs font-bold text-[#050A1C] bg-[#FF5B1F] px-2 py-0.5">
                    03
                  </span>
                  {lang === 'tr' ? 'Süreç Nasıl İşler?' : lang === 'ar' ? 'كيف تعمل هذه الخدمة؟' : 'How does it Work?'}
                </h3>
                <p className="text-[#A6B2D0] text-sm leading-relaxed whitespace-pre-line">
                  {data.ai_desc.how_works}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5 bg-[#101C45] border border-[#E9E4D8]/25 p-7 h-fit">
              <div className="w-11 h-11 bg-[#0A1330] border border-[#FF5B1F]/50 flex items-center justify-center text-[#FF5B1F]">
                <Award size={20} />
              </div>
              <h4 className="ss-display text-2xl font-black text-[#E9E4D8]">
                {lang === 'tr'
                  ? 'Örnek Proje Uygulaması'
                  : lang === 'ar'
                  ? 'تطبيق عملي واقعي'
                  : 'Example Project Delivery'}
              </h4>
              <p className="text-[#E9E4D8]/85 text-sm leading-relaxed">{data.ai_desc.example}</p>
              <div className="pt-4 border-t border-[#E9E4D8]/15 flex items-center justify-between text-xs text-[#A6B2D0]">
                <span className="ss-mono uppercase tracking-wider">
                  {lang === 'tr'
                    ? 'Garantili Mühendislik'
                    : lang === 'ar'
                    ? 'هندسة برمجية مضمونة'
                    : 'Guaranteed Engineering'}
                </span>
                <span className="ss-mono font-bold text-[#FF5B1F]">Samer Allaham</span>
              </div>
            </div>
          </div>
        )}

        {/* Tiered Pricing Packages for GEO & Advanced Services */}
        {Array.isArray(data.pricing_tiers) && data.pricing_tiers.length > 0 && (
          <div className="mb-20">
            <div className="mb-8 text-start">
              <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#0A1330] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-block mb-3">
                {lang === 'tr'
                  ? 'ŞEFFAF FİYATLANDIRMA & PAKETLER'
                  : lang === 'ar'
                  ? 'باقات وأسعار شفافة'
                  : 'TRANSPARENT PRICING TIERS'}
              </span>
              <h3 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8]">
                {lang === 'tr'
                  ? 'GEO Hizmet Paketleri & Yatırım Seçenekleri'
                  : lang === 'ar'
                  ? 'باقات وخطط خدمات GEO'
                  : 'GEO Service Packages & Pricing'}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.pricing_tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`bg-[#0A1330] border ${
                    idx === 1 ? 'border-[#FF5B1F]' : 'border-[#E9E4D8]/20'
                  } p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#FF5B1F]`}
                >
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-5 pb-4 border-b border-[#E9E4D8]/15">
                      <div>
                        <h4 className="ss-display text-2xl font-black text-[#E9E4D8]">{tier.name}</h4>
                        <span className="ss-mono text-xs text-[#A6B2D0]">{tier.billing}</span>
                      </div>
                      <span className="ss-mono text-xl sm:text-2xl font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1.5">
                        {tier.price}
                      </span>
                    </div>
                    <p className="text-[#A6B2D0] text-sm mb-6 leading-relaxed">{tier.desc}</p>
                    <ul className="flex flex-col gap-3 mb-8">
                      {tier.features.map((f, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E9E4D8]/90">
                          <span className="w-4 h-4 bg-[#FF5B1F]/15 border border-[#FF5B1F]/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="text-[#FF5B1F]" size={10} strokeWidth={3} />
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={`https://wa.me/905394611684?text=${encodeURIComponent(
                      lang === 'tr'
                        ? `Merhaba Samer, ${tier.name} (${tier.price}) paketi için Ücretsiz AI Görünürlük Analizi almak istiyorum.`
                        : lang === 'ar'
                        ? `مرحباً سامر، أود الحصول على تدقيق مجاني للظهور في الذكاء الاصطناعي لباقة ${tier.name}.`
                        : `Hi Samer, I would like to request a Free AI Visibility Audit for the ${tier.name} package.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ss-btn-primary w-full py-3.5 px-4 text-center text-xs justify-center"
                  >
                    <span>
                      {lang === 'tr'
                        ? 'Ücretsiz AI Görünürlük Analizi Alın'
                        : lang === 'ar'
                        ? 'احصل على فحص مجاني للظهور بالذكاء الاصطناعي'
                        : 'Free AI Visibility Audit'}
                    </span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* High-Density Technical Specifications Table for GEO & AI Overviews */}
        <div className="mb-20 bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8">
          <div className="mb-6 text-start">
            <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-block mb-3">
              {lang === 'tr'
                ? 'TEKNİK STANDARTLAR & SLA'
                : lang === 'ar'
                ? 'المعايير التقنية ومستوى الخدمة'
                : 'TECHNICAL STANDARDS & SLA'}
            </span>
            <h3 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8]">
              {lang === 'tr'
                ? 'Hizmet Standartları ve Teslim Güvenceleri'
                : lang === 'ar'
                ? 'معايير الجودة وضمانات التسليم التقني'
                : 'Service Standards & Delivery Guarantees'}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-y border-[#E9E4D8]/25 bg-[#101C45] text-[#E9E4D8]">
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Teknik Parametre' : lang === 'ar' ? 'المعيار التقني' : 'Parameter'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                    {lang === 'tr'
                      ? 'Taahhüt Edilen Standart'
                      : lang === 'ar'
                      ? 'المعيار الملتزم به'
                      : 'Committed Standard'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Açıklama ve Güvence' : lang === 'ar' ? 'الضمان والشرح' : 'Scope & Assurance'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-semibold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'Performans & Core Web Vitals'
                      : lang === 'ar'
                      ? 'الأداء وسرعة التحميل'
                      : 'Performance & Vitals'}
                  </td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr'
                      ? '90+ PageSpeed Mobil Skoru'
                      : lang === 'ar'
                      ? 'مؤشر أداء 90+ على الهاتف'
                      : '90+ Mobile PageSpeed'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Gereksiz scriptlerin temizlenmesi, WebP görsel optimizasyonu ve CDN ayarı.'
                      : lang === 'ar'
                      ? 'تنظيف الأكواد غير الضرورية وضغط الصور WebP وتسريع CDN.'
                      : 'Bloatware removal, WebP compression, and CDN asset caching.'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-semibold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'SEO & Schema.org Yapısal Veri'
                      : lang === 'ar'
                      ? 'البيانات المنظمة ومحركات البحث'
                      : 'Technical SEO & Schema'}
                  </td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr' ? '%100 Uyumlu JSON-LD' : lang === 'ar' ? 'تكامل كامل لـ JSON-LD' : 'Full JSON-LD Schema'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Google Rich Snippets, ürün, SSS ve organizasyon etiketleri yerleşimi.'
                      : lang === 'ar'
                      ? 'دعم نتائج جوجل الغنية ووسوم المنتجات والأسئلة الشائعة.'
                      : 'Google Rich Snippets, Product, FAQ, and LocalBusiness markup.'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-semibold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'Kod ve Mülkiyet Devri'
                      : lang === 'ar'
                      ? 'ملكية الكود والمشروع'
                      : 'Code Ownership & Handover'}
                  </td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr' ? '%100 Müşteriye Ait' : lang === 'ar' ? 'ملكية كاملة بنسبة 100%' : '100% Client-Owned'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Şablon kilidi yok; tüm erişimler ve kodlar eksiksiz müşteriye teslim edilir.'
                      : lang === 'ar'
                      ? 'بدون أي احتكار برمجي، تسليم كافة مفاتيح الوصول والملفات كاملة.'
                      : 'No vendor lock-in; complete code repository and admin rights transfer.'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Dedicated Deep-Dive Commercial Sections */}
        {serviceKey === 'e-ticaret-web-tasarim' && <EcommerceWebDesignContent />}
        {serviceKey === 'fatih-web-tasarim' && <FatihLocalSection />}

        {/* Sample Works Interactive Gallery (for urun-gorsel) */}
        {serviceKey === 'urun-gorsel' && <SampleWorksGallery />}

        {/* Contextual Pillar Blog Internal Link Strip (for all non-e-ticaret-web-tasarim service pages) */}
        {serviceKey !== 'e-ticaret-web-tasarim' && (
          <div className="mb-16 bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <span className="ss-mono text-[10px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em] inline-flex items-center gap-1.5">
                <BookOpen size={12} />
                {lang === 'tr' ? 'İLGİLİ PİLLAR REHBER' : lang === 'ar' ? 'دليل تفصيلي مرتبط' : 'RELATED PILLAR GUIDE'}
              </span>
              <h3 className="ss-display text-2xl font-black text-[#E9E4D8]">
                {serviceKey === 'site-kurulumu'
                  ? lang === 'tr'
                    ? 'Shopify mı İKAS mı? Türkiye İçin En Doğru Seçim'
                    : lang === 'ar'
                    ? 'شوبيفاي أم إيكاس: أيهما الأنسب لمتجرك في تركيا؟'
                    : 'Shopify vs İKAS: Which Platform Wins in Turkey?'
                  : serviceKey === 'optimizasyon'
                  ? lang === 'tr'
                    ? 'E-Ticaret Sitelerinde 90+ Core Web Vitals Hız Optimizasyonu'
                    : lang === 'ar'
                    ? 'دليل تسريع المتاجر الإلكترونية 90+ Core Web Vitals'
                    : '90+ Core Web Vitals Speed Guide for E-Commerce'
                  : serviceKey === 'stok-depo'
                  ? lang === 'tr'
                    ? 'Pazaryeri Entegrasyonu ile Stok Yönetimi Rehberi'
                    : lang === 'ar'
                    ? 'دليل مزامنة المخزون مع المنصات والـ ERP'
                    : 'Multi-Channel Marketplace & Stock Sync Guide'
                  : serviceKey === 'geo-optimizasyon'
                  ? lang === 'tr'
                    ? 'GEO Nedir? Yapay Zeka Arama Motorlarında Nasıl Öne Çıkılır?'
                    : lang === 'ar'
                    ? 'ما هو GEO؟ دليل التصدر في محركات الذكاء الاصطناعي'
                    : 'What is GEO? How to Rank in AI Search Engines'
                  : lang === 'tr'
                  ? 'E-Ticaret Web Tasarım Rehberi 2026'
                  : lang === 'ar'
                  ? 'دليل تصميم مواقع التجارة الإلكترونية 2026'
                  : 'E-Commerce Web Design Guide 2026'}
              </h3>
            </div>
            <Link
              to={getLocalizedPath(
                serviceKey === 'site-kurulumu'
                  ? '/blog/shopify-mi-ikas-mi-turkiye-icin-en-dogru-secim'
                  : serviceKey === 'optimizasyon'
                  ? '/blog/eticaret-90-plus-core-web-vitals-hiz-performans-ipuclari'
                  : serviceKey === 'stok-depo'
                  ? '/blog/pazaryeri-entegrasyonu-ile-stok-yonetimi-rehberi'
                  : serviceKey === 'geo-optimizasyon'
                  ? lang === 'tr'
                    ? '/blog/geo-nedir-yapay-zeka-arama-motorlarinda-nasil-one-cikilir'
                    : '/blog/what-is-geo-how-to-rank-in-ai-search-engines'
                  : '/blog/e-ticaret-web-tasarim-rehberi-2026',
                lang
              )}
              className="ss-btn-ghost px-5 py-3 text-xs whitespace-nowrap"
            >
              <span>{lang === 'tr' ? 'Rehberi Oku' : lang === 'ar' ? 'اقرأ الدليل' : 'Read Guide'}</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        )}

        {/* Dynamic Service FAQ Accordion */}
        <div className="border-t border-[#E9E4D8]/20 pt-16 mb-20 text-center">
          <div className="flex flex-col items-center gap-3 mb-10">
            <span className="ss-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5B1F]">
              FAQ
            </span>
            <h2 className="ss-display text-4xl sm:text-5xl font-black text-[#E9E4D8] tracking-tight">
              {lang === 'tr'
                ? 'Hizmet Hakkında SSS'
                : lang === 'ar'
                ? 'الأسئلة الشائعة حول الخدمة'
                : 'Service FAQ'}
            </h2>
          </div>
          <FAQ items={data.faqs} />
        </div>

        {/* Related Services — Internal Linking */}
        <div className="border-t border-[#E9E4D8]/20 pt-16">
          <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] tracking-tight mb-8">
            {lang === 'tr' ? 'İlgili Hizmetler' : lang === 'ar' ? 'خدمات ذات صلة' : 'Related Services'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['site-kurulumu', 'optimizasyon', 'web-gelistirme', 'ozel-yazilim', 'yapay-zeka']
              .filter((k) => k !== serviceKey)
              .slice(0, 3)
              .map((key) => (
                <ServiceCard
                  key={key}
                  serviceKey={key}
                  serviceData={t(`services.items.${key}`, { returnObjects: true })}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
