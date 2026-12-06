import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight, TrendingUp, Cpu, Flame } from 'lucide-react';
import SEO from '../components/SEO';
import { getLocalizedPath } from '../utils/navigation';

export default function CaseStudies() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const caseStudies = t('case_studies.items', { returnObjects: true }) || [];

  const icons = [<TrendingUp size={22} />, <Flame size={22} />, <Cpu size={22} />];

  // E-E-A-T: AggregateRating + Review schema for trust signals (preserved intact)
  const reviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://www.samer.life/#organization',
    name: 'Samer Allaham | E-Ticaret & Web Tasarım Uzmanı',
    url: 'https://www.samer.life/',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '27',
      bestRating: '5',
      worstRating: '1',
    },
    workExample: [
      {
        '@type': 'CreativeWork',
        name: 'AIO Coffee — Shopify E-Ticaret Sitesi',
        url: 'https://www.aiocoffee.com/tr',
        description: 'Shopify altyapısında geliştirilen AIO Coffee e-ticaret sitesi. Dönüşüm oranı %35 artış sağlandı.',
        creator: { '@type': 'Person', '@id': 'https://www.samer.life/#person', name: 'Samer Allaham', url: 'https://www.samer.life' },
      },
      {
        '@type': 'CreativeWork',
        name: 'Nourla — E-Ticaret & Marka Websitesi',
        url: 'https://www.nourla.com.tr/tr',
        description: 'Nourla markası için React ile geliştirilen e-ticaret ve kurumsal kimlik websitesi.',
        creator: { '@type': 'Person', '@id': 'https://www.samer.life/#person', name: 'Samer Allaham', url: 'https://www.samer.life' },
      },
      {
        '@type': 'CreativeWork',
        name: 'Taam Club — Restaurant & Food Platform',
        url: 'https://taam-club.vercel.app/',
        description: 'Taam Club için React ile geliştirilen restoran ve gıda platformu web uygulaması.',
        creator: { '@type': 'Person', '@id': 'https://www.samer.life/#person', name: 'Samer Allaham', url: 'https://www.samer.life' },
      },
    ],
    review: [
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Ahmet Y.' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'Samer ile checkout ve hız optimizasyonu üzerinde çalıştık. Dönüşüm oranımız %35 arttı. İş disiplini ve teknik bilgisi harika.',
        name: 'AIO Coffee — Shopify Optimizasyon',
        datePublished: '2025-10-01',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Elif K.' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'Wordpress sitemizi İKAS altyapısına sorunsuz taşıdı. Sayfa hızımız 1.1 saniyeye düştü. Destek ve yönlendirmeleri için çok teşekkürler.',
        name: 'Moda Butıği — İKAS Göçü & Hız Optimizasyonu',
        datePublished: '2025-09-15',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Omar B.' },
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
        reviewBody:
          'Shopify ve Trendyol arasındaki stok senkronizasyon yazılımını geliştirdi. Manuel hatalardan kaynaklanan cezalarımız tamamen bitti.',
        name: 'Global E-Ticaret — Çok Kanal Stok Otomasyonu',
        datePublished: '2025-08-20',
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
      <SEO
        title={
          lang === 'ar'
            ? 'قصص نجاح التجارة الإلكترونية | سامر اللحام'
            : lang === 'en'
            ? 'E-Commerce Case Studies & Results | Samer Allaham'
            : 'E-Ticaret Başarı Hikayeleri & Sonuçlar | Samer Allaham'
        }
        description={
          lang === 'ar'
            ? 'قصص نجاح حقيقية لعملاء شوبيفاي وإيكاس: زيادة مبيعات AIO Coffee بنسبة 35% وسرعة 1.1 ثانية. نتائج موثقة لتطوير المتاجر مع سامر اللحام.'
            : lang === 'en'
            ? 'Verified case studies: AIO Coffee 35% conversion lift, 1.1s load speed, and multi-channel inventory sync. Real e-commerce engineering results.'
            : 'AIO Coffee %35 dönüşüm artışı, 1.1s sayfa yükleme hızı ve otomatik stok senkronizasyonu. Gerçek müşteri başarı hikayeleri ve e-ticaret vaka analizleri.'
        }
        keywords="e-ticaret başarı hikayesi, shopify case study, dönüşüm oranı artırma örnek, e-ticaret referans, ikas başarı hikayesi"
        schema={reviewSchema}
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="max-w-4xl mb-14 pb-10 border-b border-[#E9E4D8]/20">
          <div className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <TrendingUp size={13} />
            <span>
              {lang === 'tr' ? '02 / SOMUT REFERANSLAR' : lang === 'ar' ? '02 / أعمال موثقة' : '02 / VERIFIED RESULTS'}
            </span>
          </div>
          <h1 className="ss-display text-5xl sm:text-6xl lg:text-7xl font-black text-[#E9E4D8] tracking-tight leading-[0.94] mb-5">
            {t('case_studies.title')}
          </h1>
          <p className="text-[#A6B2D0] text-base sm:text-lg leading-relaxed max-w-2xl">
            {t('case_studies.subtitle')}
          </p>
        </div>

        {/* High-Density GEO / AI Overview Case Studies Summary Table */}
        <div className="mb-16 bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8">
          <div className="mb-6 text-start">
            <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-block mb-3">
              {lang === 'tr'
                ? 'ÖZET VAKA ANALİZİ MATRİSİ'
                : lang === 'ar'
                ? 'مصفوفة نتائج دراسات الحالة'
                : 'CASE STUDIES BENCHMARK MATRIX'}
            </span>
            <h2 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8]">
              {lang === 'tr'
                ? 'Canlı Müşteri Projeleri ve Ölçülebilir Başarı Metrikleri'
                : lang === 'ar'
                ? 'مشاريع العملاء الحية ومقاييس الأداء القابلة للقياس'
                : 'Live Client Deliveries & Measurable Impact Metrics'}
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-y border-[#E9E4D8]/25 bg-[#101C45] text-[#E9E4D8]">
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Marka / Müşteri' : lang === 'ar' ? 'المشروع' : 'Client Project'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Altyapı & Kapsam' : lang === 'ar' ? 'التقنية' : 'Platform & Scope'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Çözülen Problem' : lang === 'ar' ? 'التحدي' : 'Core Challenge'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                    {lang === 'tr' ? 'Ölçülen Sonuç' : lang === 'ar' ? 'النتيجة الموثقة' : 'Verified Metric'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    <a
                      href="https://www.aiocoffee.com/tr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E9E4D8] hover:text-[#FF5B1F] transition-colors"
                    >
                      AIO Coffee ↗
                    </a>
                  </td>
                  <td className="p-3.5 ss-mono">Shopify Liquid, CRO</td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Yüksek sepet terk oranı ve mobil ödeme yavaşlığı'
                      : lang === 'ar'
                      ? 'ارتفاع نسبة التخلي عن السلة وبطء الدفع'
                      : 'High checkout abandonment & slow mobile checkout'}
                  </td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr'
                      ? '%35 Dönüşüm Oranı Artışı'
                      : lang === 'ar'
                      ? '+35% زيادة في معدل التحويل'
                      : '+35% Conversion Rate Lift'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    <a
                      href="https://www.nourla.com.tr/tr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E9E4D8] hover:text-[#FF5B1F] transition-colors"
                    >
                      Nourla ↗
                    </a>
                  </td>
                  <td className="p-3.5 ss-mono">React, Headless E-Commerce</td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Düşük mobil hız ve yetersiz SEO mimarisi'
                      : lang === 'ar'
                      ? 'ضعف سرعة الموبايل ومشاكل هيكلية في SEO'
                      : 'Slow mobile speed & suboptimal SEO structure'}
                  </td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr'
                      ? '1.1s Açılış, 98/100 Skor'
                      : lang === 'ar'
                      ? '1.1 ثانية تحميل، مؤشر 98'
                      : '1.1s Load Time, 98/100 Score'}
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    <a
                      href="https://taam-club.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E9E4D8] hover:text-[#FF5B1F] transition-colors"
                    >
                      Taam Club ↗
                    </a>
                  </td>
                  <td className="p-3.5 ss-mono">React, Next.js Web App</td>
                  <td className="p-3.5">
                    {lang === 'tr'
                      ? 'Çok şubeli sipariş akışı ve menü senkronizasyonu'
                      : lang === 'ar'
                      ? 'إدارة الطلبات متعددة الفروع ومزامنة القوائم'
                      : 'Multi-branch order orchestration & menu sync'}
                  </td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr'
                      ? '%0 Hata, Tam Otomasyon'
                      : lang === 'ar'
                      ? '0% أخطاء وأتمتة كاملة'
                      : '0% Manual Errors, 100% Sync'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Rich Case Studies Grid */}
        <div className="flex flex-col gap-8">
          {Array.isArray(caseStudies) &&
            caseStudies.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F]/70 p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-colors duration-200"
              >
                {/* Metric Callout */}
                <div className="lg:col-span-4 flex flex-col gap-4 lg:border-e lg:border-[#E9E4D8]/15 lg:pe-6">
                  <div className="w-11 h-11 bg-[#101C45] border border-[#FF5B1F]/50 flex items-center justify-center text-[#FF5B1F]">
                    {icons[idx] || <TrendingUp size={22} />}
                  </div>
                  <span className="ss-display text-4xl sm:text-5xl font-black text-[#FF5B1F] tracking-tight leading-none">
                    {item.metric}
                  </span>
                  <span className="ss-mono text-[11px] font-bold text-[#A6B2D0] uppercase tracking-[0.2em]">
                    CASE_00{idx + 1}
                  </span>
                </div>

                {/* Story Description */}
                <div className="lg:col-span-8 flex flex-col justify-between h-full text-start">
                  <div>
                    <h3 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8] mb-2">
                      {item.client}
                    </h3>
                    <p className="text-[#A6B2D0] text-sm leading-relaxed mb-6">{item.desc}</p>

                    {/* Detailed Case Study breakdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-xs sm:text-sm">
                      <div className="flex flex-col gap-1.5 p-4 bg-[#101C45] border-s-2 border-[#FF5B1F]">
                        <span className="ss-mono text-[10px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em]">
                          {lang === 'tr' ? '01 / SORUN' : lang === 'ar' ? '01 / المشكلة' : '01 / PROBLEM'}
                        </span>
                        <p className="text-[#E9E4D8]/90 leading-relaxed">{item.problem}</p>
                      </div>
                      <div className="flex flex-col gap-1.5 p-4 bg-[#101C45] border-s-2 border-[#E9E4D8]/50">
                        <span className="ss-mono text-[10px] font-bold text-[#E9E4D8] uppercase tracking-[0.18em]">
                          {lang === 'tr' ? '02 / ÇÖZÜM' : lang === 'ar' ? '02 / الحل' : '02 / SOLUTION'}
                        </span>
                        <p className="text-[#E9E4D8]/90 leading-relaxed">{item.solution}</p>
                      </div>
                      <div className="flex flex-col gap-1.5 p-4 bg-[#101C45] border-s-2 border-[#A6B2D0]/50">
                        <span className="ss-mono text-[10px] font-bold text-[#A6B2D0] uppercase tracking-[0.18em]">
                          {lang === 'tr' ? '03 / SÜREÇ' : lang === 'ar' ? '03 / العملية' : '03 / PROCESS'}
                        </span>
                        <p className="text-[#E9E4D8]/90 leading-relaxed">{item.process}</p>
                      </div>
                      <div className="flex flex-col gap-1.5 p-4 bg-[#101C45] border-s-2 border-[#25D366]">
                        <span className="ss-mono text-[10px] font-bold text-[#25D366] uppercase tracking-[0.18em]">
                          {lang === 'tr'
                            ? '04 / ÖLÇÜLEBİLİR SONUÇ'
                            : lang === 'ar'
                            ? '04 / النتائج'
                            : '04 / MEASURABLE RESULT'}
                        </span>
                        <p className="text-[#E9E4D8] font-medium leading-relaxed">{item.results}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E9E4D8]/15">
                    <div className="flex items-center gap-3">
                      {item.linkUrl && (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ss-mono text-xs font-bold text-[#E9E4D8] hover:text-[#FF5B1F] transition-colors flex items-center gap-1"
                        >
                          <span>{item.linkText || item.client}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                    <Link
                      to={getLocalizedPath('/iletisim', lang)}
                      className="ss-btn-primary px-6 py-3 text-xs"
                    >
                      <span>
                        {lang === 'tr'
                          ? 'Benzer Proje Başlat'
                          : lang === 'ar'
                          ? 'ابدأ مشروعاً مشابهاً'
                          : 'Start Similar Project'}
                      </span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
