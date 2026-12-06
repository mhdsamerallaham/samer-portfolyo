import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import SEO from '../components/SEO';
import ServiceCard from '../components/ServiceCard';
import { getLocalizedPath } from '../utils/navigation';

export default function ServicesOverview() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const servicesKeys = [
    'site-kurulumu',
    'optimizasyon',
    'geo-optimizasyon',
    'urun-gorsel',
    'stok-depo',
    'aylik-yonetim',
    'web-gelistirme',
    'ozel-yazilim',
    'yapay-zeka',
  ];

  return (
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
      {/* SEO metadata for services page */}
      <SEO
        title={t('nav.services')}
        description={t('services.subtitle')}
        keywords="shopify site kurma, ikas e ticaret sitesi, e ticaret danışmanlığı, ürün fotoğraf düzenleme, web tasarım hizmetleri"
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 text-start">
        {/* Header Section */}
        <div className="max-w-4xl mb-14 pb-10 border-b border-[#E9E4D8]/20">
          <div className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <Layers size={13} />
            <span>
              {lang === 'tr' ? '01 / TÜM HİZMETLER' : lang === 'ar' ? '01 / كافة الخدمات' : '01 / ALL SERVICES'}
            </span>
          </div>
          <h1 className="ss-display text-5xl sm:text-6xl lg:text-7xl font-black text-[#E9E4D8] tracking-tight leading-[0.94] mb-6">
            {t('services.title')}
          </h1>
          <p className="text-[#A6B2D0] text-base sm:text-lg leading-relaxed max-w-2xl">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {servicesKeys.map((key) => (
            <ServiceCard
              key={key}
              serviceKey={key}
              serviceData={t(`services.items.${key}`, { returnObjects: true })}
              recommended={key === 'site-kurulumu'}
            />
          ))}
        </div>

        {/* High-Density GEO / AI Overview Service Deliverables Matrix */}
        <div className="mb-20 bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8">
          <div className="mb-6 text-start">
            <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-block mb-3">
              {lang === 'tr'
                ? 'HİZMET VE TESLİMAT MATRİSİ'
                : lang === 'ar'
                ? 'مصفوفة الخدمات ومخرجات العمل'
                : 'SERVICES & DELIVERABLES MATRIX'}
            </span>
            <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] leading-tight">
              {lang === 'tr'
                ? 'Hizmet Kapsamı, Süre ve Hedef Kitle Tablosu'
                : lang === 'ar'
                ? 'جدول نطاق الخدمات والمدد الزمنية والمخرجات'
                : 'Service Scope, Timelines & Deliverables Overview'}
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-y border-[#E9E4D8]/25 bg-[#101C45] text-[#E9E4D8]">
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Hizmet Alanı' : lang === 'ar' ? 'الخدمة' : 'Service'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Altyapı & Teknoloji' : lang === 'ar' ? 'التقنية' : 'Tech Stack'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Teslim Süresi' : lang === 'ar' ? 'المدة' : 'Timeline'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Temel Çıktılar' : lang === 'ar' ? 'المخرجات' : 'Key Deliverables'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Kimler İçin Uygun' : lang === 'ar' ? 'الفئة المستهدفة' : 'Ideal For'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'E-Ticaret Site Kurulumu'
                      : lang === 'ar'
                      ? 'إنشاء متجر إلكتروني'
                      : 'E-Commerce Store Setup'}
                  </td>
                  <td className="p-3.5 ss-mono text-[#FF5B1F] font-semibold">Shopify / İKAS</td>
                  <td className="p-3.5 ss-mono font-semibold text-[#E9E4D8]">
                    3 - 7 {lang === 'tr' ? 'Gün' : lang === 'ar' ? 'أيام' : 'Days'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Özel tema, ödeme altyapısı, kargo ve SEO ayarları'
                      : lang === 'ar'
                      ? 'قالب مخصص، بوابات دفع، ربط الشحن وتهيئة SEO'
                      : 'Custom theme, payment gateways, shipping & SEO setup'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Yeni başlayanlar ve platform taşıyan markalar'
                      : lang === 'ar'
                      ? 'المتاجر الجديدة والناقلة لمنصة أفضل'
                      : 'New ventures & migrating stores'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'Dönüşüm & Hız (CRO)'
                      : lang === 'ar'
                      ? 'تحسين التحويل والسرعة'
                      : 'Conversion Rate & Speed (CRO)'}
                  </td>
                  <td className="p-3.5 ss-mono text-[#FF5B1F] font-semibold">Liquid / WebP / CDN</td>
                  <td className="p-3.5 ss-mono font-semibold text-[#E9E4D8]">
                    5 - 10 {lang === 'tr' ? 'Gün' : lang === 'ar' ? 'أيام' : 'Days'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? '90+ Core Web Vitals skoru, tek sayfa ödeme akışı'
                      : lang === 'ar'
                      ? 'مؤشر أداء 90+، تسريع الدفع وتبسيط الشراء'
                      : '90+ Core Web Vitals, one-page checkout flow'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Reklam bütçesi olan ancak satış dönüşümü düşük markalar'
                      : lang === 'ar'
                      ? 'المتاجر ذات الزيارات العالية والتحويل المنخفض'
                      : 'High traffic stores with low conversion'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'GEO & Yapay Zeka Optimizasyonu'
                      : lang === 'ar'
                      ? 'تحسين محركات الذكاء الاصطناعي (GEO)'
                      : 'Generative Engine Optimization (GEO)'}
                  </td>
                  <td className="p-3.5 ss-mono text-[#FF5B1F] font-semibold">Schema.org / JSON-LD / llms.txt</td>
                  <td className="p-3.5 ss-mono font-semibold text-[#E9E4D8]">
                    5 - 10 {lang === 'tr' ? 'Gün' : lang === 'ar' ? 'أيام' : 'Days'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Gemini, ChatGPT ve Perplexity aramalarında marka önerisi ve atıf altyapısı'
                      : lang === 'ar'
                      ? 'تصدر نتائج محركات الذكاء الاصطناعي والاستشهاد بالعلامة التجارية'
                      : 'Direct AI citations, knowledge graph schema, brand recommendation'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Klasik SEO ötesinde AI arama çağına lider girmek isteyen markalar'
                      : lang === 'ar'
                      ? 'العلامات التجارية الساعية للريادة في عصر محركات الذكاء الاصطناعي'
                      : 'Forward-thinking brands targeting modern AI search authority'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'Web Tasarım & Geliştirme'
                      : lang === 'ar'
                      ? 'تصميم وتطوير المواقع'
                      : 'Web Design & React Development'}
                  </td>
                  <td className="p-3.5 ss-mono text-[#FF5B1F] font-semibold">React / Next.js / Tailwind</td>
                  <td className="p-3.5 ss-mono font-semibold text-[#E9E4D8]">
                    2 - 3 {lang === 'tr' ? 'Hafta' : lang === 'ar' ? 'أسابيع' : 'Weeks'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Mobile-first kurumsal tasarım, headless mimari'
                      : lang === 'ar'
                      ? 'تصميم شركات للهواتف أولاً، وبنية Headless'
                      : 'Mobile-first corporate design, headless frontend'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Kurumsal şirketler ve prestij odaklı işletmeler'
                      : lang === 'ar'
                      ? 'الشركات والمؤسسات الباحثة عن حضور قوي'
                      : 'Corporate brands seeking modern UX'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr'
                      ? 'Stok & API Entegrasyonu'
                      : lang === 'ar'
                      ? 'مزامنة المخزون والـ API'
                      : 'Inventory & Marketplace API'}
                  </td>
                  <td className="p-3.5 ss-mono text-[#FF5B1F] font-semibold">Node.js / REST / Webhook</td>
                  <td className="p-3.5 ss-mono font-semibold text-[#E9E4D8]">
                    1 - 2 {lang === 'tr' ? 'Hafta' : lang === 'ar' ? 'أسابيع' : 'Weeks'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Trendyol, Hepsiburada ve ERP otomatik senkron'
                      : lang === 'ar'
                      ? 'مزامنة آلية بين المنصات وERP والمنظومات'
                      : 'Automated bi-directional ERP & marketplace sync'}
                  </td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Çok kanallı satış yapan ve manuel hataları bitirmek isteyenler'
                      : lang === 'ar'
                      ? 'التجار متعددو القنوات لتفادي الأخطاء اليدوية'
                      : 'Omnichannel merchants ending manual work'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Shopify vs İKAS Comparison Banner */}
        <div className="bg-[#0A1330] border border-[#E9E4D8]/25 p-8 md:p-12 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 text-start">
            <span className="ss-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5B1F]">
              {lang === 'tr' ? 'ALTYAPI KARŞILAŞTIRMASI' : lang === 'ar' ? 'مقارنة المنصات' : 'PLATFORM COMPARISON'}
            </span>
            <h2 className="ss-display text-3xl md:text-5xl font-black text-[#E9E4D8] tracking-tight leading-[0.98]">
              {lang === 'tr'
                ? 'Shopify mı İKAS mı? Hangisini Seçmelisiniz?'
                : lang === 'ar'
                ? 'شوبيفاي أم إيكاس؟ أيهما تختار لمتجرك؟'
                : 'Shopify or İKAS? Which to Choose?'}
            </h2>
            <p className="text-[#A6B2D0] text-sm md:text-base leading-relaxed">
              {lang === 'tr'
                ? 'E-ticarette en önemli adım doğru altyapı seçimidir. Shopify ile küresel pazarlara açılabilir ve devasa entegrasyon havuzundan faydalanabilirsiniz. İKAS ise Türkiye pazarında inanılmaz yüksek hızlar, sıfır işlem komisyonu ve yerleşik yerel entegrasyonlar sunar. Hangisinin işletmeniz için doğru karar olduğunu detaylı analiz edip seçiyoruz.'
                : lang === 'ar'
                ? 'اختيار منصة التجارة الإلكترونية المناسبة يحدد سرعة نموك. يوفر شوبيفاي قابلية توسع عالمية ودعم متعدد العملات، بينما تقدم إيكاس في تركيا سرعات استثنائية وبدون عمولات على المعاملات مع بوابات دفع محلية مدمجة. نحلل متطلباتك وننفذ الخيار الأنسب لعملك.'
                : 'Choosing the right engine dictates your growth. Shopify delivers global scaling with multi-currency checkout, while Turkish domestic performer İKAS provides blistering speeds, zero fees, and built-in local integration templates. We map out and implement the ideal choice for your business.'}
            </p>
            <div className="flex flex-wrap gap-5 mt-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E9E4D8]">
                <CheckCircle2 size={16} className="text-[#FF5B1F]" />
                <span>Shopify: Global Scalability & Apps</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E9E4D8]">
                <CheckCircle2 size={16} className="text-[#FF5B1F]" />
                <span>İKAS: Turbo Speed & Turkey Ready</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 bg-[#101C45] p-6 sm:p-7 border border-[#E9E4D8]/20 w-full text-start">
            <ul className="flex flex-col gap-3 text-xs sm:text-sm leading-relaxed text-[#E9E4D8]/90">
              <li className="flex gap-2.5">
                <span className="ss-mono text-[#FF5B1F] font-bold">&gt;</span>
                <span>
                  {lang === 'tr'
                    ? 'Hedef Pazarınız Türkiye ise: İKAS'
                    : lang === 'ar'
                    ? 'إذا كان سوقك المستهدف تركيا: إيكاس'
                    : 'Turkish Domestic Target: İKAS'}
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="ss-mono text-[#FF5B1F] font-bold">&gt;</span>
                <span>
                  {lang === 'tr'
                    ? 'Hedef Pazarınız Küresel ise: Shopify'
                    : lang === 'ar'
                    ? 'إذا كان سوقك المستهدف عالمياً: شوبيفاي'
                    : 'Global Export Target: Shopify'}
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="ss-mono text-[#FF5B1F] font-bold">&gt;</span>
                <span>
                  {lang === 'tr'
                    ? 'Kararsızsanız: Birlikte Ücretsiz Analiz Edelim'
                    : lang === 'ar'
                    ? 'غير متأكد؟ دعنا نحلل مشروعك مجاناً'
                    : "Unsure? Let's analyze it together for free"}
                </span>
              </li>
            </ul>
            <Link
              to={getLocalizedPath('/iletisim?service=site-kurulumu', lang)}
              className="ss-btn-primary mt-4 py-3.5 px-6 text-center text-xs justify-center"
            >
              <span>
                {lang === 'tr'
                  ? 'Ücretsiz Yol Haritası Alın'
                  : lang === 'ar'
                  ? 'احصل على خارطة طريق مجانية'
                  : 'Get Free Project Roadmap'}
              </span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
