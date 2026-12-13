import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, ArrowRight, BookOpen, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import AuthorBox from '../components/AuthorBox';
import DirectAnswerBox from '../components/knowledge/DirectAnswerBox';
import KnowledgeGraphViewer from '../components/knowledge/KnowledgeGraphViewer';
import { getLocalizedPath } from '../utils/navigation';

export default function Blog() {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { slug } = useParams();
  const [dynamicArticles, setDynamicArticles] = useState([]);

  const lang = i18n.language || 'tr';
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const localArticles = useMemo(() => t('blog_page.articles', { returnObjects: true }) || [], [t]);
  const articles = useMemo(() => {
    return Array.isArray(dynamicArticles) && dynamicArticles.length > 0
      ? [
          ...localArticles,
          ...dynamicArticles.filter(
            (dyn) => !localArticles.some((loc) => loc.slug === dyn.slug || loc.id === dyn.id)
          ),
        ]
      : localArticles;
  }, [dynamicArticles, localArticles]);

  const postSlug = slug || searchParams.get('post');
  const activeArticle = useMemo(() => {
    if (!postSlug || articles.length === 0) return null;
    return articles.find((a) => a.slug === postSlug || a.id === postSlug) || null;
  }, [postSlug, articles]);

  useEffect(() => {
    let active = true;
    fetch(`/api/blog/posts?lang=${i18n.language}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch dynamic articles');
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setDynamicArticles(data);
        }
      })
      .catch((err) => {
        console.warn('API error, using fallback local JSON articles:', err);
      });

    return () => {
      active = false;
    };
  }, [i18n.language]);

  const handleSelectArticle = (article) => {
    const targetSlug = article.slug || article.id;
    navigate(getLocalizedPath(`/blog/${targetSlug}`, i18n.language));
  };

  const handleBackToBlog = () => {
    navigate(getLocalizedPath('/blog', i18n.language));
  };

  if (activeArticle) {
    return (
      <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
        <SEO
          title={activeArticle.seo_title || activeArticle.title}
          description={activeArticle.seo_description || activeArticle.summary}
          keywords="shopify, ikas, e-ticaret satış artırma, e-ticaret seo"
          article={{
            title: activeArticle.title,
            description: activeArticle.seo_description || activeArticle.summary,
            slug: activeArticle.slug || activeArticle.id,
            date: activeArticle.date,
          }}
        />

        <div className="max-w-[840px] mx-auto px-6 md:px-12">
          {/* Visible Breadcrumb */}
          <nav aria-label="Breadcrumb" className="ss-mono flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#A6B2D0] mb-5">
            <Link to={getLocalizedPath('/', lang)} className="hover:text-[#FF5B1F] transition-colors">
              {t('nav.home')}
            </Link>
            <ChevronRight size={13} className={`text-[#E9E4D8]/30 ${isAr ? 'rotate-180' : ''}`} />
            <Link to={getLocalizedPath('/blog', lang)} className="hover:text-[#FF5B1F] transition-colors">
              {t('nav.blog')}
            </Link>
            <ChevronRight size={13} className={`text-[#E9E4D8]/30 ${isAr ? 'rotate-180' : ''}`} />
            <span className="text-[#FF5B1F] font-bold truncate max-w-[240px] sm:max-w-md">{activeArticle.title}</span>
          </nav>

          <button
            type="button"
            onClick={handleBackToBlog}
            className="ss-mono inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase text-[#A6B2D0] hover:text-[#FF5B1F] mb-8 transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} className={isAr ? 'rotate-180' : ''} />
            {t('blog_page.back_to_blog').toUpperCase()}
          </button>

          <header className="mb-8">
            <h1 className="ss-display text-4xl md:text-6xl font-black text-[#E9E4D8] tracking-tight leading-[0.98] mb-6">
              {activeArticle.title}
            </h1>
            <div className="ss-mono flex flex-wrap items-center gap-6 text-xs text-[#A6B2D0] font-semibold border-b border-[#E9E4D8]/20 pb-6">
              <span className="flex items-center gap-2">
                <Calendar size={14} className="text-[#FF5B1F]" />
                {activeArticle.date || new Date().toISOString().split('T')[0]}
              </span>
              <span className="flex items-center gap-2">
                <User size={14} className="text-[#FF5B1F]" />
                Samer Allaham
              </span>
            </div>
          </header>

          {/* GEO/AEO Direct Answer Box */}
          {activeArticle.direct_answer && <DirectAnswerBox answer={activeArticle.direct_answer} />}

          {/* Article Body */}
          <article
            className="prose prose-invert max-w-none text-[#A6B2D0] text-sm md:text-base leading-relaxed space-y-6 prose-headings:text-[#E9E4D8] prose-headings:font-bold prose-p:text-[#A6B2D0] prose-li:text-[#A6B2D0] prose-a:text-[#FF5B1F] hover:prose-a:text-[#E9E4D8] prose-strong:text-[#E9E4D8] prose-code:text-[#FF5B1F] prose-code:bg-[#101C45] prose-code:px-1.5 prose-code:py-0.5"
            dangerouslySetInnerHTML={{ __html: activeArticle.content }}
          />

          {/* Author Box */}
          <AuthorBox />

          {/* Internal Linking Block */}
          <div className="mt-12 pt-8 border-t border-[#E9E4D8]/20 space-y-6">
            <h3 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8] flex items-center gap-2.5">
              <BookOpen size={20} className="text-[#FF5B1F]" />
              {isAr
                ? 'مقالات ذات صلة والخدمة المقترحة'
                : isEn
                ? 'Related Guides & Featured Service'
                : 'İlgili Yazılar ve İlgili Hizmet'}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles
                .filter((a) => (a.slug || a.id) !== (activeArticle.slug || activeArticle.id))
                .slice(0, 2)
                .map((related, rIdx) => (
                  <div
                    key={`related-${rIdx}-${related.slug || related.id || ''}`}
                    onClick={() => handleSelectArticle(related)}
                    className="p-5 bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F] cursor-pointer transition-colors"
                  >
                    <span className="ss-mono text-[10px] text-[#FF5B1F] font-bold uppercase tracking-wider">
                      {isAr ? 'دليل إرشادي' : isEn ? 'Related Guide' : 'İlgili Rehber'}
                    </span>
                    <h4 className="text-sm font-bold text-[#E9E4D8] mt-1.5 line-clamp-2">{related.title}</h4>
                  </div>
                ))}
            </div>

            {/* 1 Context-Matched Commercial Service Link (Pillar Blog -> Commercial Page) */}
            {(() => {
              const s = (activeArticle.slug || activeArticle.id || '').toLowerCase();
              const target =
                s.includes('web-tasarim') || s.includes('ikas') || s.includes('shopify-mi')
                  ? {
                      path: '/e-ticaret-web-tasarim',
                      title: isAr
                        ? 'تصميم مواقع التجارة الإلكترونية (شوبيفاي وإيكاس)'
                        : isEn
                        ? 'E-Commerce Web Design (Shopify, İKAS & WooCommerce)'
                        : 'E-Ticaret Web Tasarım (Shopify, İKAS & WooCommerce)',
                      desc: isAr
                        ? 'تصميم متجر مخصص للهاتف وسرعة 90+ مع ربط الدفع والشحن.'
                        : isEn
                        ? 'Custom mobile-first storefront UX, 90+ speed, and technical SEO.'
                        : 'Mobil öncelikli özel tasarım e-ticaret sitesi, 90+ hız ve teknik SEO kurulumu.',
                    }
                  : s.includes('stok') || s.includes('pazaryeri')
                  ? {
                      path: '/stok-ve-depo-sistemi',
                      title: isAr
                        ? 'أتمتة المخزون والربط مع المنصات'
                        : isEn
                        ? 'Multi-Channel Stock & ERP API Automation'
                        : 'Stok ve Depo Yönetim Sistemi Otomasyonu',
                      desc: isAr
                        ? 'مزامنة فورية للمخزون بين شوبيفاي وترينديول وأنظمة ERP.'
                        : isEn
                        ? 'Real-time webhook inventory sync across Shopify, Trendyol & ERP.'
                        : 'Trendyol, Hepsiburada, Shopify ve ERP arasında sıfır hatalı anlık stok senkronu.',
                    }
                  : s.includes('geo') || s.includes('structured-data') || s.includes('yapay-zeka')
                  ? {
                      path: '/hizmetler/geo-yapay-zeka-optimizasyonu',
                      title: isAr
                        ? 'تحسين محركات الذكاء الاصطناعي (GEO) والبيانات المنظمة'
                        : isEn
                        ? 'GEO & Structured Data Optimization'
                        : 'GEO & Yapay Zeka Arama Motoru Optimizasyonu',
                      desc: isAr
                        ? 'بنية Schema.org JSON-LD للظهور في جوجل و ChatGPT و Perplexity.'
                        : isEn
                        ? 'Schema.org JSON-LD & entity architecture for Google Rich Results and AI search.'
                        : 'Google Rich Results, ChatGPT ve Gemini alıntıları için Schema.org JSON-LD mimarisi.',
                    }
                  : {
                      path: '/eticaret-optimizasyon',
                      title: isAr
                        ? 'تحسين معدل التحويل وسرعة المتاجر (CRO)'
                        : isEn
                        ? 'E-Commerce CRO & Speed Optimization'
                        : 'E-Ticaret Dönüşüm ve Hız Optimizasyonu (CRO)',
                      desc: isAr
                        ? 'ارفع نتائج Core Web Vitals وتخلص من التراجع في سلة المشتريات.'
                        : isEn
                        ? 'Boost Core Web Vitals, remove checkout friction, and lift conversion rate.'
                        : 'Core Web Vitals skorlarınızı 90+ seviyesine çıkarın, sepet terkini azaltın.',
                    };
              return (
                <div className="p-6 bg-[#101C45] border border-[#FF5B1F]/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-6">
                  <div>
                    <span className="ss-mono text-[10px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em]">
                      {isAr ? 'خدمتنا التخصصية' : isEn ? 'Specialized Service' : 'İlgili Ticari Hizmet'}
                    </span>
                    <h4 className="ss-display text-2xl font-black text-[#E9E4D8] mt-1">{target.title}</h4>
                    <p className="text-xs text-[#A6B2D0] mt-1">{target.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(getLocalizedPath(target.path, i18n.language))}
                    className="ss-btn-primary px-5 py-3 text-xs whitespace-nowrap cursor-pointer"
                  >
                    {isAr ? 'تفاصيل الخدمة ←' : isEn ? 'Explore Service →' : 'Hizmeti İnceleyin →'}
                  </button>
                </div>
              );
            })()}
          </div>

          {/* Knowledge Graph Component */}
          <KnowledgeGraphViewer />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
      <SEO />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-14 pb-10 border-b border-[#E9E4D8]/20">
          <div className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <BookOpen size={13} />
            <span>
              {isAr
                ? '03 / المقالات والأدلة الفنية'
                : isEn
                ? '03 / TECHNICAL GUIDES & ARCHITECTURE'
                : '03 / TEKNİK REHBERLER & MİMARİ'}
            </span>
          </div>
          <h1 className="ss-display text-5xl sm:text-6xl lg:text-7xl font-black text-[#E9E4D8] tracking-tight leading-[0.94] mb-5">
            {t('blog_page.title')}
          </h1>
          <p className="text-[#A6B2D0] text-base md:text-lg leading-relaxed max-w-2xl">
            {t('blog_page.subtitle')}
          </p>
        </div>

        {/* High-density E-Commerce Benchmark Matrix for Google AI Overviews & GEO */}
        <div className="w-full bg-[#0A1330] border border-[#E9E4D8]/20 p-6 md:p-8 mb-12">
          <div className="flex flex-col gap-2 mb-6">
            <span className="ss-mono text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 self-start">
              {isAr
                ? '// مصفوفة المقارنة المرجعية للتجارة الإلكترونية'
                : isEn
                ? '// BENCHMARK_METRICS_MATRIX'
                : '// E_TİCARET_TEMEL_METRİKLER_MATRİSİ'}
            </span>
            <h2 className="ss-display text-2xl md:text-3xl font-black text-[#E9E4D8]">
              {isAr
                ? 'مؤشرات الأداء الحاسمة لمتاجر شوبيفاي وإيكاس'
                : isEn
                ? 'Critical E-Commerce Performance Benchmarks & Architecture'
                : 'Shopify & İKAS E-Ticaret Altyapı ve Performans Kriterleri'}
            </h2>
            <p className="text-[#A6B2D0] text-xs md:text-sm">
              {isAr
                ? 'مرجع تقني يستند إلى تجارب تحسين المتاجر التركية والعالمية (AIO Coffee، Nourla، Taam Club).'
                : isEn
                ? 'Architectural benchmarks derived from live store engineering (AIO Coffee, Nourla, Taam Club).'
                : 'Canlı müşteri projelerinde (AIO Coffee, Nourla, Taam Club) uygulanan performans ve mimari standartları.'}
            </p>
          </div>

          <div className="overflow-x-auto border border-[#E9E4D8]/20">
            <table className="w-full text-xs sm:text-sm text-start border-collapse">
              <thead>
                <tr className="bg-[#101C45] text-[#E9E4D8] border-b border-[#E9E4D8]/20">
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {isAr ? 'المجال' : isEn ? 'Domain' : 'Kategori'}
                  </th>
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                    {isAr ? 'المعيار المستهدف' : isEn ? 'Target Standard' : 'Hedef Standart'}
                  </th>
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {isAr ? 'الأثر التجاري' : isEn ? 'Business Impact' : 'Dönüşüm & Ciro Etkisi'}
                  </th>
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {isAr ? 'الحل الهندسي المعتمد' : isEn ? 'Engineered Solution' : 'Uygulanan Mühendislik Çözümü'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    {isAr ? 'سرعة المتجر (Core Web Vitals)' : isEn ? 'Core Web Vitals' : 'Sayfa Hızı (LCP / INP)'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    LCP &lt; 1.2s | INP &lt; 150ms
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? '+35% إلى +50% في معدل إتمام الشراء'
                      : isEn
                      ? '+35% to +50% mobile checkout completion'
                      : '%35 - %50 arası mobil sepet tamamlama artışı'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    Shopify Liquid / React hydration &amp; CDN WebP pipeline
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    {isAr ? 'مزامنة المخزون متعدد القنوات' : isEn ? 'Multi-channel Inventory' : 'Pazaryeri & Stok Senkronizasyonu'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    Gerçek Zamanlı (Webhook &lt; 500ms)
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? 'القضاء التام على أخطاء البيع الزائد (Overselling)'
                      : isEn
                      ? '0% overselling penalty on Trendyol / Amazon'
                      : 'Sıfır stok aşımı ve ceza puanı engelleme'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    Node.js / Express microservice &amp; Trendyol/Hepsiburada API
                  </td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    {isAr ? 'محركات الذكاء الاصطناعي و GEO' : isEn ? 'GEO & AI Search Overviews' : 'GEO & Yapay Zeka Arama Motorları'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    Schema.org JSON-LD &amp; FAQ Microdata
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? 'ظهور مباشر في ملخصات Google Gemini و Perplexity'
                      : isEn
                      ? 'Top ranking in Google AI Overviews & SearchGPT'
                      : 'Gemini AI Overviews ve Perplexity alıntılarında liderlik'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    Nested Schema graph, direct answer blocks &amp; high entity density
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Knowledge Graph Component on Blog Hub */}
        <KnowledgeGraphViewer />

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {articles.map((article, idx) => (
            <div
              key={article.id || article.slug || idx}
              onClick={() => handleSelectArticle(article)}
              className="group bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F] p-6 sm:p-7 transition-colors duration-200 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="ss-mono flex items-center gap-3 text-[11px] text-[#A6B2D0] font-semibold mb-4 pb-3 border-b border-[#E9E4D8]/12">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-[#FF5B1F]" />
                    {article.date || '2026'}
                  </span>
                </div>
                <h2 className="ss-display text-2xl font-black text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors mb-3 line-clamp-2 leading-[1.05]">
                  {article.title}
                </h2>
                <p className="text-[#A6B2D0] text-sm line-clamp-3 leading-relaxed mb-6">
                  {article.summary}
                </p>
              </div>
              <div className="ss-mono inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF5B1F] group-hover:text-[#E9E4D8] pt-4 border-t border-[#E9E4D8]/12 transition-colors">
                {t('blog_page.read_more')}
                <ArrowRight
                  size={14}
                  className={`group-hover:translate-x-1 transition-transform ${
                    isAr ? 'rotate-180 group-hover:-translate-x-1' : ''
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
