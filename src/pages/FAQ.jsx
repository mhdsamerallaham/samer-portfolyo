import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  Sparkles,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  UserCheck,
} from 'lucide-react';
import SEO from '../components/SEO';
import { getLocalizedPath } from '../utils/navigation';

const defaultFaqs = [
  {
    id: 'shopify-conversion-optimization',
    slug: 'shopify-donusum-orani-nasil-artirilir',
    category: 'Shopify',
    question: 'Shopify Mağazalarında Dönüşüm Oranı (CR) Nasıl Artırılır?',
    short_answer:
      'Shopify dönüşüm oranını artırmak için mobil sayfa yüklenme hızını 2 saniyenin altına indirmeli, tek sayfalı (one-page) ödeme adımına geçmeli ve ürün sayfalarına hareketli satın alma butonları (sticky CTA) eklemelisiniz. Bu 3 adım, sepeti terk etme oranını ortalama %35 oranında düşürür.',
    content: `
      <h3>1. Mobil Hız ve Performans Optimizasyonu</h3>
      <p>Kullanıcıların %80'i mobil cihazlardan alışveriş yapar. Görsellerinizi WebP formatına dönüştürüp gereksiz uygulamaları temizleyerek mobil açılış süresini optimize edin.</p>
      <h3>2. Tek Sayfalı Ödeme (One-Page Checkout)</h3>
      <p>Uzun ve çok adımlı ödeme formları dönüşümün en büyük düşmanıdır. Tek sayfada tamamlanan ödeme süreci müşteri güvenini artırır.</p>
      <h3>3. Güven Unsurları ve Şeffaflık</h3>
      <p>Ödeme butonlarının hemen altına SSL sertifikası, hızlı kargo logosu ve gerçek müşteri yorumlarını ekleyin.</p>
    `,
    who_is_this_for:
      'Shopify altyapısı kullanan, reklam bütçesi harcamasına rağmen satış dönüşümü düşük kalan e-ticaret marka sahipleri ve geliştiriciler için.',
    cta_text: 'Shopify Mağazanızı Birlikte Optimize Edelim',
    cta_link: '/eticaret-optimizasyon',
  },
  {
    id: 'ikas-vs-shopify-seo',
    slug: 'ikas-mi-shopify-mi-seo-icin-hangisi-daha-iyi',
    category: 'İKAS',
    question: 'İKAS mı Shopify mı? Türkiye E-Ticaret Pazarında SEO ve Hız Karşılaştırması',
    short_answer:
      "Türkiye pazarında yerel ödeme sistemleri ve yerel sunucu hızı açısından İKAS daha avantajlıyken, küresel pazaryeri entegrasyonları ve geniş eklenti ekosistemi açısından Shopify öne çıkar. Her iki platform da doğru teknik SEO kurgusu ile Google'da üst sıralara çıkabilir.",
    content: `
      <h3>Hız ve Sunucu Lokasyonu</h3>
      <p>İKAS, Türkiye merkezli CDN ve sunucuları sayesinde yerel kullanıcılara çok yüksek PageSpeed skorları sunar. Shopify ise global CDN ağı ile dünya çapında yüksek performans sağlar.</p>
      <h3>Teknik SEO Esnekliği</h3>
      <p>Şablon özelleştirmesi ve özel canonical/meta etiket yönetimi her iki platformda da mümkündür. Önemli olan doğru yapısal veri (Schema.org) entegrasyonudur.</p>
    `,
    who_is_this_for:
      'Yerel veya uluslararası pazara açılmak isteyen, altyapı seçimi aşamasındaki e-ticaret girişimcileri.',
    cta_text: 'Doğru Altyapı Seçimi İçin Ücretsiz Danışmanlık Alın',
    cta_link: '/eticaret-site-kurulumu',
  },
  {
    id: 'product-page-ux-automation',
    slug: 'urun-detay-sayfasi-ux-ve-otomasyon-rehberi',
    category: 'UX & Automation',
    question: 'E-Ticaret Ürün Detay Sayfası (PDP) UX Tasarımı ve Otomasyonu Nasıl Yapılır?',
    short_answer:
      'Etkili bir ürün detay sayfası; yüksek çözünürlüklü 360° ürün görselleri, net fiyatlandırma, stok otomasyonu ve yapay zeka destekli canlı sohbet (chatbot) ile desteklenmelidir. Doğru kurgulanan PDP tasarımları doğrudan satın alma kararını hızlandırır.',
    content: `
      <h3>Görsel Hiyerarşi ve Okunabilirlik</h3>
      <p>Ürün başlığı, net fiyat ve dikkat çekici satın alma butonu ilk ekranda (above-the-fold) kaydırma gerektirmeden görünmelidir.</p>
      <h3>Stok ve Depo Entegrasyon Otomasyonu</h3>
      <p>Anlık stok güncellemeleri sayesinde tüketicilere 'Son 3 Ürün' uyarısı verilerek aciliyet hissi oluşturulur.</p>
    `,
    who_is_this_for:
      'Ürün sayfalarında ziyaretçi kaybeden, dönüşüm oranını ve ortalama sepet tutarını (AOV) artırmak isteyen e-ticaret yöneticileri.',
    cta_text: 'Ürün Görsel ve İçerik Çözümlerimizi İnceleyin',
    cta_link: '/urun-gorsel-ve-icerik',
  },
  {
    id: 'ai-chatbot-ecommerce-integration',
    slug: 'eticarette-yapay-zeka-chatbot-entegrasyonu-nasil-yapilir',
    category: 'AI & Automation',
    question: 'E-Ticarette Yapay Zeka Chatbot Entegrasyonu Satışları Nasıl Artırır?',
    short_answer:
      "Yapay zeka chatbot'ları, 7/24 müşteri sorularını yanıtlayarak, ürün önerilerinde bulunarak ve kargo takibini otomatikleştirerek destek yükünü %60 azaltır ve satış dönüşümünü %20 artırır.",
    content: `
      <h3>Kişiselleştirilmiş Ürün Tavsiyeleri</h3>
      <p>Ziyaretçinin sitedeki davranışlarını analiz eden GPT tabanlı botlar, tam aradıkları ürünleri anında sohbet penceresinde önerir.</p>
      <h3>Otomatik Kargo ve İade Sorgulama</h3>
      <p>Müşteriler sipariş durumlarını temsilciye bağlanmadan saniyeler içinde sorgulayabilir.</p>
    `,
    who_is_this_for:
      'Müşteri hizmetleri yükünü azaltmak ve gece saatlerinde gelen trafiği satışa dönüştürmek isteyen markalar.',
    cta_text: 'Yapay Zeka Chatbot Çözümümüzü Keşfedin',
    cta_link: '/yapay-zeka-cozumleri',
  },
];

export default function FAQ() {
  const { i18n } = useTranslation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const lang = i18n.language || 'tr';
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const [faqs, setFaqs] = useState(defaultFaqs);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/faq/posts?lang=${i18n.language}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.posts) && data.posts.length > 0) {
          setFaqs(data.posts);
        }
      })
      .catch((err) => {
        console.warn('API error, using default GEO/AEO items:', err);
      });

    return () => {
      active = false;
    };
  }, [i18n.language]);

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam && faqs.length > 0) {
      const match = faqs.find((f) => f.slug === qParam || f.id === qParam);
      if (match) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpenId(match.id || match.slug);
      }
    }
  }, [searchParams, faqs]);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      (faq.question || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (faq.short_answer || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' ||
      (faq.category || 'e-commerce').toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const rawCategories = ['All', 'Shopify', 'İKAS', 'UX & Automation', 'AI & Automation'];

  const getCategoryLabel = (cat) => {
    if (cat === 'All') return isAr ? 'الكل' : isEn ? 'All' : 'Tümü';
    return cat;
  };

  return (
    <>
      <SEO faqItems={faqs.slice(0, 10).map((f) => ({ q: f.question, a: f.short_answer || '' }))} />

      <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-start">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 pb-10 border-b border-[#E9E4D8]/20">
            <div className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {isAr
                ? '04 / مركز المعرفة والأسئلة الشائعة (GEO & AEO)'
                : isEn
                ? '04 / GEO & AEO KNOWLEDGE HUB'
                : '04 / GEO & AEO BİLGİ MERKEZİ'}
            </div>
            <h1 className="ss-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-[#E9E4D8] leading-[0.94] mb-5">
              {isAr
                ? 'دليل التجارة الإلكترونية، شوبيفاي والأتمتة'
                : isEn
                ? 'E-Commerce, Shopify & Automation Knowledge Base'
                : 'E-Ticaret, Shopify & Otomasyon Rehberi'}
            </h1>
            <p className="text-[#A6B2D0] max-w-2xl text-sm sm:text-base leading-relaxed">
              {isAr
                ? 'إجابات تقنية دقيقة ومصممة لنماذج الذكاء الاصطناعي (Gemini، Perplexity) ومحركات البحث لحل مشكلات المتاجر الإلكترونية.'
                : isEn
                ? 'Direct, architectural answers optimized for AI engines (Gemini, SearchGPT) and search crawlers to scale online revenue.'
                : 'Arama motorları ve yapay zeka sistemleri için optimize edilmiş, doğrudan uygulamaya yönelik uzman yanıtları ve adım adım çözümler.'}
            </p>
          </div>

          {/* High-density Fast Resolution Table for AI Overviews & GEO */}
          <div className="w-full bg-[#0A1330] border border-[#E9E4D8]/20 p-6 md:p-8 mb-10">
            <div className="flex flex-col gap-2 mb-6">
              <span className="ss-mono text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 self-start">
                {isAr ? '// مصفوفة الحلول السريعة' : isEn ? '// FAST_RESOLUTION_MATRIX' : '// HIZLI_ÇÖZÜM_MATRİSİ'}
              </span>
              <h2 className="ss-display text-2xl md:text-3xl font-black text-[#E9E4D8]">
                {isAr
                  ? 'ملخص المشاكل التقنية الشائعة والحلول الهندسية'
                  : isEn
                  ? 'Core E-Commerce Technical Challenges & Solutions'
                  : 'En Çok Karşılaşılan E-Ticaret Sorunları & Çözüm Matrisi'}
              </h2>
            </div>

            <div className="overflow-x-auto border border-[#E9E4D8]/20">
              <table className="w-full text-xs sm:text-sm text-start border-collapse">
                <thead>
                  <tr className="bg-[#101C45] text-[#E9E4D8] border-b border-[#E9E4D8]/20">
                    <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                      {isAr ? 'التحدي / السؤال' : isEn ? 'Challenge / Question' : 'Sorun / Soru'}
                    </th>
                    <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                      {isAr ? 'السبب الجذري' : isEn ? 'Root Cause' : 'Kök Neden'}
                    </th>
                    <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                      {isAr ? 'الحل الهندسي المباشر' : isEn ? 'Engineered Fix' : 'Mühendislik Çözümü'}
                    </th>
                    <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                      {isAr ? 'النتيجة المتوقعة' : isEn ? 'Expected ROI' : 'Ölçülebilir Çıktı'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                  <tr className="hover:bg-[#101C45]/60 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                      {isAr ? 'انخفاض معدل إتمام الشراء على الهاتف' : isEn ? 'High mobile cart drop-off' : 'Mobil Sepet Terk Oranı Yüksek'}
                    </td>
                    <td className="py-3.5 px-4 text-start">
                      {isAr ? 'بطء LCP (> 3s) وتعدد خطوات الدفع' : isEn ? 'Slow LCP (>3s) & multi-step checkout friction' : 'Yavaş LCP (>3s) ve çok adımlı karmaşık ödeme akışı'}
                    </td>
                    <td className="py-3.5 px-4 text-start">One-page checkout + sticky CTA + WebP optimization</td>
                    <td className="py-3.5 px-4 ss-mono font-bold text-[#FF5B1F] text-start">%35+ CR artışı</td>
                  </tr>
                  <tr className="hover:bg-[#101C45]/60 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                      {isAr ? 'أخطاء مزامنة المخزون مع ترينديول' : isEn ? 'Trendyol/Amazon stock desync' : 'Trendyol / Pazaryeri Stok Uyuşmazlığı'}
                    </td>
                    <td className="py-3.5 px-4 text-start">
                      {isAr ? 'الاعتماد على المزامنة اليدوية أو polling بطيء' : isEn ? 'Manual excel sync or delayed batch cron' : 'Manuel Excel yükleme veya gecikmeli toplu güncelleme'}
                    </td>
                    <td className="py-3.5 px-4 text-start">Real-time Webhook listener + ERP API microservice</td>
                    <td className="py-3.5 px-4 ss-mono font-bold text-[#FF5B1F] text-start">0 stok hatası</td>
                  </tr>
                  <tr className="hover:bg-[#101C45]/60 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                      {isAr ? 'ضعف الظهور في ملخصات الذكاء الاصطناعي' : isEn ? 'Missing from Gemini & AI Overviews' : 'Google AI Overviews & GEO Eksikliği'}
                    </td>
                    <td className="py-3.5 px-4 text-start">
                      {isAr ? 'غياب Schema JSON-LD وهيكلية الأسئلة المباشرة' : isEn ? 'Missing Schema markup & direct answer blocks' : 'Yapılandırılmış veri eksikliği ve dağınık içerik'}
                    </td>
                    <td className="py-3.5 px-4 text-start">Schema.org FAQPage/QAPage graph + Direct Answer boxes</td>
                    <td className="py-3.5 px-4 ss-mono font-bold text-[#FF5B1F] text-start">AI alıntılarında liderlik</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="mb-10 space-y-4">
            <div className="relative">
              <Search
                className={`absolute ${isAr ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF5B1F]`}
              />
              <input
                type="text"
                placeholder={
                  isAr
                    ? 'ابحث عن سؤال أو موضوع (مثال: معدل تحويل شوبيفاي، إيكاس SEO، شات بوت)...'
                    : isEn
                    ? 'Search questions or topics (e.g. Shopify conversion rate, İKAS SEO, Chatbot)...'
                    : 'Bir soru veya konu arayın (örn: Shopify dönüşüm oranı, İKAS SEO, Chatbot)...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full ${isAr ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-3.5 bg-[#0A1330] border border-[#E9E4D8]/25 text-[#E9E4D8] placeholder-[#A6B2D0]/60 focus:outline-none focus:border-[#FF5B1F] transition-colors text-sm`}
              />
            </div>

            {/* Category Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {rawCategories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`ss-mono px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer border ${
                    selectedCategory.toLowerCase() === cat.toLowerCase()
                      ? 'bg-[#FF5B1F] border-[#FF5B1F] text-[#050A1C]'
                      : 'bg-[#0A1330] text-[#E9E4D8] border-[#E9E4D8]/20 hover:border-[#FF5B1F]'
                  }`}
                >
                  {getCategoryLabel(cat)}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => {
              const itemId = faq.id || faq.slug || index;
              const isOpen = openId === itemId;

              return (
                <div
                  key={itemId}
                  className={`bg-[#0A1330] border ${
                    isOpen ? 'border-[#FF5B1F]' : 'border-[#E9E4D8]/20'
                  } overflow-hidden transition-colors duration-200 hover:border-[#FF5B1F]/70`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : itemId)}
                    className="w-full p-5 sm:p-6 text-start flex items-start justify-between gap-4 focus:outline-none cursor-pointer"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="ss-mono px-2.5 py-0.5 bg-[#101C45] border border-[#E9E4D8]/20 text-[#E9E4D8] text-[10px] uppercase tracking-wider font-bold">
                          {faq.category || 'e-commerce'}
                        </span>
                        <span className="ss-mono flex items-center gap-1 text-[10px] text-[#FF5B1F] bg-[#101C45] px-2.5 py-0.5 border border-[#FF5B1F]/40 font-bold uppercase tracking-wider">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {isAr ? 'إجابة مؤكدة' : isEn ? 'Verified Answer' : 'Doğrulanmış Yanıt'}
                        </span>
                      </div>
                      <h2 className="ss-display text-xl sm:text-2xl font-black text-[#E9E4D8] leading-snug">
                        {faq.question}
                      </h2>
                    </div>
                    <div
                      className={`p-2 border transition-all duration-200 flex-shrink-0 ${
                        isOpen
                          ? 'rotate-180 bg-[#FF5B1F] border-[#FF5B1F] text-[#050A1C]'
                          : 'bg-[#101C45] border-[#E9E4D8]/20 text-[#E9E4D8]'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 space-y-6 border-t border-[#E9E4D8]/15 pt-5">
                      {/* Short Answer */}
                      <div className="p-4 bg-[#101C45] border-s-2 border-[#FF5B1F]">
                        <div className="ss-mono flex items-center gap-2 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-wider mb-2">
                          <Zap className="w-4 h-4" />
                          {isAr
                            ? 'الإجابة المباشرة (Direct AI Answer)'
                            : isEn
                            ? 'Direct AI & Snippet Answer'
                            : 'Doğrudan Yanıt (Direct AI & Snippet Answer)'}
                        </div>
                        <p className="text-[#E9E4D8] text-sm sm:text-base leading-relaxed">{faq.short_answer}</p>
                      </div>

                      {/* Detailed Answer HTML Content */}
                      <div
                        className="prose prose-invert max-w-none text-[#A6B2D0] text-sm sm:text-base leading-relaxed space-y-4 prose-headings:text-[#E9E4D8] prose-headings:font-bold prose-p:text-[#A6B2D0] prose-strong:text-[#E9E4D8] prose-a:text-[#FF5B1F]"
                        dangerouslySetInnerHTML={{ __html: faq.content }}
                      />

                      {/* Who is this for */}
                      {faq.who_is_this_for && (
                        <div className="p-4 bg-[#050A1C] border border-[#E9E4D8]/15 space-y-1.5">
                          <div className="ss-mono flex items-center gap-2 text-[11px] font-bold text-[#A6B2D0] uppercase tracking-wider">
                            <UserCheck className="w-4 h-4 text-[#FF5B1F]" />
                            {isAr ? 'لمن هذا الدليل؟' : isEn ? 'Who is this for?' : 'Bu Rehber Kimler İçin?'}
                          </div>
                          <p className="text-[#E9E4D8]/90 text-xs sm:text-sm">{faq.who_is_this_for}</p>
                        </div>
                      )}

                      {/* CTA & Dedicated Page Link */}
                      <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E4D8]/15">
                        <Link
                          to={getLocalizedPath(`/faq/${faq.slug}`, i18n.language)}
                          className="ss-mono inline-flex items-center gap-1.5 text-xs text-[#E9E4D8] hover:text-[#FF5B1F] font-bold transition-colors"
                        >
                          {isAr ? 'عرض في صفحة مستقلة' : isEn ? 'View Dedicated Page' : 'Müstakil Detay Sayfasında Gör'}{' '}
                          <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                        </Link>

                        {faq.cta_text && (
                          <button
                            type="button"
                            onClick={() => navigate(getLocalizedPath(faq.cta_link || '/iletisim', i18n.language))}
                            className="ss-btn-primary px-5 py-2.5 text-xs cursor-pointer"
                          >
                            {faq.cta_text}
                            <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filteredFaqs.length === 0 && (
              <div className="text-center py-12 bg-[#0A1330] border border-[#E9E4D8]/20 p-8">
                <HelpCircle className="w-12 h-12 text-[#FF5B1F] mx-auto mb-3" />
                <h3 className="ss-display text-2xl font-black text-[#E9E4D8] mb-2">
                  {isAr
                    ? 'لم يتم العثور على نتائج'
                    : isEn
                    ? 'No Matching Answers Found'
                    : 'Aramanızla Eşleşen Yanıt Bulunamadı'}
                </h3>
                <p className="text-[#A6B2D0] text-sm mb-5">
                  {isAr
                    ? 'يمكنك تجربة كلمات بحث أخرى أو التواصل معنا مباشرة.'
                    : isEn
                    ? 'Try different keywords or contact us directly for assistance.'
                    : 'Farklı anahtar kelimeler deneyebilir veya bizimle doğrudan iletişime geçebilirsiniz.'}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(getLocalizedPath('/iletisim', i18n.language))}
                  className="ss-btn-primary px-5 py-2.5 text-xs cursor-pointer"
                >
                  {isAr ? 'تواصل معنا' : isEn ? 'Ask a Question' : 'Bize Soru Sorun'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
