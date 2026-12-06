import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  ChevronRight,
  ArrowRight,
  UserCheck,
  Zap,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import SEO from '../components/SEO';
import AuthorBox from '../components/AuthorBox';
import { getLocalizedPath } from '../utils/navigation';

export default function FAQDetail() {
  const { t, i18n } = useTranslation();
  const { slug } = useParams();
  const navigate = useNavigate();

  const [faq, setFaq] = useState(null);
  const [relatedFaqs, setRelatedFaqs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(true);

    fetch(`/api/faq/posts?lang=${i18n.language}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.posts) && data.posts.length > 0) {
          const match = data.posts.find((f) => f.slug === slug || f.id === slug);
          if (match) {
            setFaq(match);
            setRelatedFaqs(data.posts.filter((f) => f.slug !== slug).slice(0, 3));
          } else {
            setFaq(null);
          }
        }
      })
      .catch((err) => {
        console.warn('API error loading Q&A detail:', err);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, i18n.language]);

  const lang = i18n.language || 'tr';
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-32 pb-20 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#E9E4D8]/20 border-t-[#FF5B1F] rounded-full animate-spin" />
      </div>
    );
  }

  if (!faq) {
    return (
      <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto bg-[#0A1330] border border-[#E9E4D8]/20 p-8">
          <HelpCircle className="w-12 h-12 text-[#FF5B1F] mx-auto mb-4" />
          <h2 className="ss-display text-2xl font-black text-[#E9E4D8] mb-2">
            {isAr ? 'لم يتم العثور على السؤال' : isEn ? 'Question Not Found' : 'Soru Bulunamadı'}
          </h2>
          <p className="text-[#A6B2D0] text-sm mb-6">
            {isAr
              ? 'قد يكون تم تعديل أو نقل هذا السؤال إلى عنوان آخر.'
              : isEn
              ? 'The requested FAQ may have been updated or moved.'
              : 'Aradığınız soru kaldırılmış veya adresi değişmiş olabilir.'}
          </p>
          <Link to={getLocalizedPath('/faq', i18n.language)} className="ss-btn-primary px-5 py-2.5 text-xs">
            <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            {isAr ? 'العودة إلى الأسئلة الشائعة' : isEn ? 'Back to Knowledge Base' : 'Tüm SSS & Rehberlere Dön'}
          </Link>
        </div>
      </div>
    );
  }

  const qnaSchema = {
    '@context': 'https://schema.org',
    '@type': 'QAPage',
    mainEntity: {
      '@type': 'Question',
      name: faq.question,
      text: faq.question,
      answerCount: 1,
      upvoteCount: 42,
      datePublished: faq.published_at || '2026-07-27',
      author: {
        '@type': 'Person',
        name: 'Samer Allaham',
        url: 'https://www.samer.life/hakkimda',
      },
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${faq.short_answer || ''} ${faq.content ? faq.content.replace(/<[^>]*>?/gm, '') : ''}`,
        upvoteCount: 42,
        datePublished: faq.published_at || '2026-07-27',
        url: typeof window !== 'undefined' ? window.location.href : `https://www.samer.life/faq/${faq.slug}`,
        author: {
          '@type': 'Person',
          name: 'Samer Allaham',
          url: 'https://www.samer.life/hakkimda',
        },
      },
    },
  };

  return (
    <>
      <SEO title={`${faq.question} | Samer`} description={faq.short_answer} schema={qnaSchema} />

      <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 text-start">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Breadcrumb Navigation */}
          <nav className="ss-mono flex items-center gap-2 text-[11px] text-[#A6B2D0] overflow-x-auto whitespace-nowrap py-1">
            <Link to={getLocalizedPath('/', i18n.language)} className="hover:text-[#FF5B1F] transition-colors">
              {t('nav.home')}
            </Link>
            <ChevronRight className={`w-3.5 h-3.5 text-[#E9E4D8]/30 flex-shrink-0 ${isAr ? 'rotate-180' : ''}`} />
            <Link to={getLocalizedPath('/faq', i18n.language)} className="hover:text-[#FF5B1F] transition-colors">
              {isAr ? 'الأسئلة الشائعة' : isEn ? 'FAQ & Knowledge Base' : 'SSS & Bilgi Bankası'}
            </Link>
            <ChevronRight className={`w-3.5 h-3.5 text-[#E9E4D8]/30 flex-shrink-0 ${isAr ? 'rotate-180' : ''}`} />
            <span className="text-[#FF5B1F] font-bold truncate max-w-[200px] sm:max-w-xs">{faq.question}</span>
          </nav>

          {/* Back Button */}
          <Link
            to={getLocalizedPath('/faq', i18n.language)}
            className="ss-mono inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#A6B2D0] hover:text-[#FF5B1F] transition-colors"
          >
            <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            {isAr ? 'العودة لجميع الأسئلة' : isEn ? 'Back to All Questions' : 'Tüm Sorulara Dön'}
          </Link>

          {/* Article Header Card */}
          <div className="bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="ss-mono px-3 py-1 bg-[#101C45] border border-[#E9E4D8]/20 text-[#E9E4D8] text-[11px] font-bold uppercase tracking-wider">
                {faq.category || 'e-commerce'}
              </span>
              <span className="ss-mono flex items-center gap-1.5 text-[11px] text-[#FF5B1F] bg-[#101C45] px-3 py-1 border border-[#FF5B1F]/40 font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                {isAr
                  ? 'إجابة موثقة للذكاء الاصطناعي (GEO / AEO)'
                  : isEn
                  ? 'AEO / GEO Verified Answer'
                  : 'AEO / GEO Doğrulanmış Yanıt'}
              </span>
            </div>

            <h1 className="ss-display text-3xl sm:text-5xl font-black leading-[0.98] text-[#E9E4D8]">
              {faq.question}
            </h1>

            {/* GEO Direct Answer Box */}
            <div className="p-5 sm:p-6 bg-[#101C45] border-s-2 border-[#FF5B1F] space-y-2">
              <div className="ss-mono flex items-center gap-2 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-wider">
                <Zap className="w-4 h-4" />
                {isAr
                  ? 'الإجابة المباشرة (Direct AI & Snippet Answer)'
                  : isEn
                  ? 'Direct AI & Snippet Answer'
                  : 'Öne Çıkan Doğrudan Yanıt (Direct AI & Snippet Answer)'}
              </div>
              <p className="text-[#E9E4D8] text-base sm:text-lg leading-relaxed">{faq.short_answer}</p>
            </div>

            {/* Detailed Answer HTML Content */}
            <div
              className="prose prose-invert max-w-none text-[#A6B2D0] text-base leading-relaxed space-y-4 pt-4 border-t border-[#E9E4D8]/15 prose-headings:text-[#E9E4D8] prose-headings:font-bold prose-p:text-[#A6B2D0] prose-strong:text-[#E9E4D8] prose-a:text-[#FF5B1F]"
              dangerouslySetInnerHTML={{ __html: faq.content }}
            />

            {/* Who is this for */}
            {faq.who_is_this_for && (
              <div className="p-5 bg-[#050A1C] border border-[#E9E4D8]/15 space-y-2">
                <div className="ss-mono flex items-center gap-2 text-[11px] font-bold text-[#A6B2D0] uppercase tracking-wider">
                  <UserCheck className="w-4 h-4 text-[#FF5B1F]" />
                  {isAr ? 'لمن هذا الدليل والحل؟' : isEn ? 'Who is this solution for?' : 'Bu Rehber ve Çözüm Kimler İçin?'}
                </div>
                <p className="text-[#E9E4D8]/90 text-sm sm:text-base leading-relaxed">{faq.who_is_this_for}</p>
              </div>
            )}

            {/* E-E-A-T Author Box */}
            <AuthorBox />

            {/* CTA Box */}
            {faq.cta_text && (
              <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E9E4D8]/15">
                <div className="text-start space-y-1">
                  <h4 className="ss-display text-xl font-black text-[#E9E4D8]">
                    {isAr
                      ? 'هل تحتاج إلى استشارة خاصة لمتجرك؟'
                      : isEn
                      ? 'Need a Custom Architecture or Integration?'
                      : 'Özel Bir Entegrasyona mı İhtiyacınız Var?'}
                  </h4>
                  <p className="text-xs text-[#A6B2D0]">
                    {isAr
                      ? 'يمكنني تصميم خطة مخصصة لمتجرك على شوبيفاي أو إيكاس لتحسين الأداء والمبيعات.'
                      : isEn
                      ? 'Get a tailored e-commerce, CRO, and API automation blueprint for your brand.'
                      : 'Projenize özel SEO, e-ticaret ve otomasyon kurgusu hazırlayabilirim.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(getLocalizedPath(faq.cta_link || '/iletisim', i18n.language))}
                  className="ss-btn-primary w-full sm:w-auto px-6 py-3 text-xs justify-center cursor-pointer whitespace-nowrap"
                >
                  {faq.cta_text}
                  <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              </div>
            )}
          </div>

          {/* Related Q&A Section */}
          {relatedFaqs.length > 0 && (
            <div className="space-y-4 pt-4">
              <h3 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF5B1F]" />
                {isAr
                  ? 'أسئلة واستشارات ذات صلة'
                  : isEn
                  ? 'Related Questions & Solutions'
                  : 'İlgili Diğer Soru ve Yanıtlar'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedFaqs.map((rel) => (
                  <Link
                    key={rel.id || rel.slug}
                    to={getLocalizedPath(`/faq/${rel.slug}`, i18n.language)}
                    className="p-5 bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F] transition-colors space-y-2 flex flex-col justify-between group"
                  >
                    <span className="ss-mono text-[10px] text-[#FF5B1F] font-bold uppercase">
                      {rel.category || 'e-commerce'}
                    </span>
                    <h4 className="text-sm font-bold text-[#E9E4D8] group-hover:text-[#FF5B1F] transition-colors line-clamp-2">
                      {rel.question}
                    </h4>
                    <span className="ss-mono text-xs text-[#A6B2D0] inline-flex items-center gap-1 group-hover:text-[#E9E4D8] pt-2 font-medium">
                      {isAr ? 'قراءة الإجابة' : isEn ? 'Read Answer' : 'İncele'}{' '}
                      <ArrowRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
