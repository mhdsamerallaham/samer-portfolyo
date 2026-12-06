import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Award, GraduationCap, Compass, ArrowUpRight, Terminal, MapPin, Code2, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { getLocalizedPath } from '../utils/navigation';

export default function About() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const isAr = lang === 'ar';

  const values = t('about_page.values', { returnObjects: true }) || [];

  const [activePose, setActivePose] = useState(0);
  const portraitRef = useRef(null);

  const poses = [
    {
      src: '/samer/poses/pose-arms.webp',
      label: lang === 'tr' ? 'MÜHENDİS' : lang === 'ar' ? 'المهندس' : 'ENGINEER',
    },
    {
      src: '/samer/poses/pose-laptop.webp',
      label: lang === 'tr' ? 'GELİŞTİRİCİ' : lang === 'ar' ? 'المطور' : 'BUILDER',
    },
    {
      src: '/samer/poses/pose-front.webp',
      label: lang === 'tr' ? 'STRATEJİST' : lang === 'ar' ? 'الاستراتيجي' : 'STRATEGIST',
    },
  ];

  const handleHeroPointerMove = (e) => {
    if (!portraitRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    portraitRef.current.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0)`;
  };

  const handleHeroPointerLeave = () => {
    if (!portraitRef.current) return;
    portraitRef.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const skillGroups = [
    {
      title: lang === 'tr' ? 'E-Ticaret' : lang === 'ar' ? 'التجارة الإلكترونية' : 'E-Commerce',
      items: ['Shopify Liquid', 'İKAS API', 'Custom Checkout', 'Payment Integration', 'SEO Auditing'],
    },
    {
      title: lang === 'tr' ? 'Arka Yüz & Otomasyon' : lang === 'ar' ? 'الخلفية والأتمتة' : 'Backend & Automation',
      items: ['Node.js', 'Python', 'RESTful APIs', 'Webhooks', 'ERP Sync'],
    },
    {
      title: lang === 'tr' ? 'Ön Yüz & Tasarım' : lang === 'ar' ? 'الواجهات والتصميم' : 'Frontend & Design',
      items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Responsive UX'],
    },
    {
      title: lang === 'tr' ? 'AI & Yapay Zeka' : lang === 'ar' ? 'الذكاء الاصطناعي' : 'AI & Machine Learning',
      items: ['GPT / Gemini API', 'Chatbot Development', 'Prompt Engineering', 'AI Automation', 'Data Analysis'],
    },
  ];

  return (
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pb-24 text-start overflow-x-clip">
      <SEO
        title={t('nav.about')}
        description={t('about_page.bio')}
        keywords="samer allaham, e ticaret uzmanı, shopify yazılımcı, ikas uzmanı, yazılım geliştirici, fatih web tasarımcı"
      />

      {/* SHUTTER STREET CINEMATIC HERO */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative pt-28 sm:pt-32 pb-16 lg:pb-0 lg:min-h-[86vh] flex items-end border-b border-[#E9E4D8]/20 overflow-hidden"
      >
        {/* Architectural Grid & Warm Studio Glow Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 52% 60% at 72% 48%, rgba(255, 91, 31, 0.16) 0%, rgba(16, 28, 69, 0.42) 45%, rgba(5, 10, 28, 0) 78%), linear-gradient(to right, rgba(233, 228, 216, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(233, 228, 216, 0.045) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 72px 72px, 72px 72px',
          }}
        />

        {/* Monumental Sky Wordmark (matching homepage 3D sky SAMER) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-20 sm:top-16 flex justify-center overflow-hidden"
        >
          <span className="ss-display text-[22vw] lg:text-[17vw] font-black leading-[0.82] tracking-tight text-[#E9E4D8]/[0.055] whitespace-nowrap">
            SAMER®
          </span>
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col gap-5 lg:pb-16">
            <div className="flex flex-wrap items-center gap-3">
              <span className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/60 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="w-2 h-2 bg-[#FF5B1F] inline-block" />
                {lang === 'tr' ? '05 / HAKKIMDA · SAMER ALLAHAM' : lang === 'ar' ? '05 / من أنا · سامر اللحام' : '05 / ABOUT · SAMER ALLAHAM'}
              </span>
              <span className="ss-mono inline-flex items-center gap-1.5 px-3 py-1 bg-[#0A1330] border border-[#E9E4D8]/20 text-[#A6B2D0] text-[11px] uppercase tracking-[0.14em]">
                <MapPin size={12} className="text-[#FF5B1F]" />
                İSTANBUL, FATİH
              </span>
            </div>

            <h1 className="ss-display text-6xl sm:text-7xl lg:text-[6.2rem] font-black text-[#E9E4D8] tracking-tight leading-[0.88]">
              {t('about_page.title')}
            </h1>

            <h2 className="ss-mono text-xs sm:text-sm font-bold text-[#FF5B1F] tracking-[0.16em] uppercase border-s-2 border-[#FF5B1F] ps-3.5">
              {t('about_page.subtitle')}
            </h2>

            <p className="text-[#E9E4D8]/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
              {t('about_page.bio')}
            </p>

            {/* Primary & Ghost CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`https://wa.me/905394611684?text=${encodeURIComponent(
                  lang === 'tr'
                    ? 'Merhaba Samer, projeniz ve çalışma süreciniz hakkında görüşmek istiyorum.'
                    : lang === 'ar'
                    ? 'مرحباً سامر، أود التحدث حول مشروعي.'
                    : 'Hi Samer, I would like to discuss my project with you.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ss-btn-primary px-6 py-3.5 text-xs"
              >
                <span>
                  {lang === 'tr'
                    ? 'WHATSAPP İLE GÖRÜŞELİM'
                    : lang === 'ar'
                    ? 'تواصل عبر واتساب'
                    : 'CHAT ON WHATSAPP'}
                </span>
                <ArrowUpRight size={15} />
              </a>
              <Link
                to={getLocalizedPath('/basari-hikayeleri', lang)}
                className="ss-btn-ghost px-6 py-3.5 text-xs"
              >
                <span>
                  {lang === 'tr'
                    ? 'BAŞARI HİKAYELERİ'
                    : lang === 'ar'
                    ? 'قصص النجاح'
                    : 'CASE STUDIES'}
                </span>
                <ArrowUpRight size={15} />
              </Link>
            </div>

            {/* Verified Spec Strip */}
            <div className="grid grid-cols-3 gap-3 pt-6 mt-2 border-t border-[#E9E4D8]/15 max-w-xl">
              <div>
                <span className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] leading-none block">
                  5+ {lang === 'tr' ? 'YIL' : lang === 'ar' ? 'سنوات' : 'YRS'}
                </span>
                <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase tracking-wider mt-1 block">
                  {lang === 'tr' ? 'MÜHENDİSLİK' : lang === 'ar' ? 'خبرة هندسية' : 'ENGINEERING'}
                </span>
              </div>
              <div className="border-s border-[#E9E4D8]/15 ps-3">
                <span className="ss-display text-3xl sm:text-4xl font-black text-[#FF5B1F] leading-none block">
                  4.9 / 5
                </span>
                <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase tracking-wider mt-1 block">
                  {lang === 'tr' ? '27 MÜŞTERİ YORUMU' : lang === 'ar' ? '27 تقييم عميل' : '27 CLIENT REVIEWS'}
                </span>
              </div>
              <div className="border-s border-[#E9E4D8]/15 ps-3">
                <span className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] leading-none block">
                  TR·EN·AR
                </span>
                <span className="ss-mono text-[10px] text-[#A6B2D0] uppercase tracking-wider mt-1 block">
                  {lang === 'tr' ? '3 DİLDE DESTEK' : lang === 'ar' ? 'دعم بـ 3 لغات' : 'TRILINGUAL'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Studio Portrait + VS Code Stage (mirrors homepage 3D stage) */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-end min-h-[420px] sm:min-h-[500px] lg:min-h-[600px]">
            {/* Floating VS Code IDE Backdrop Card */}
            <div
              aria-hidden="true"
              className="w-full max-w-[420px] bg-[#0A1330] border border-[#E9E4D8]/25 shadow-2xl absolute top-4 sm:top-6 inset-x-0 mx-auto overflow-hidden"
            >
              <div className="flex items-center justify-between px-3.5 py-2 bg-[#101C45] border-b border-[#E9E4D8]/15">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5B1F]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E9E4D8]/35" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#25D366]/80" />
                </div>
                <span className="ss-mono text-[10px] text-[#A6B2D0] flex items-center gap-1.5">
                  <Terminal size={11} className="text-[#FF5B1F]" />
                  samer.engineer.ts
                </span>
              </div>
              <pre className="ss-mono text-[11px] leading-[1.6] p-4 text-[#A6B2D0] overflow-hidden select-none">
                <code>
                  <span className="text-[#FF5B1F]">export const</span>{' '}
                  <span className="text-[#E9E4D8]">samer</span> = {'{\n'}
                  {'  '}role: <span className="text-[#25D366]">&apos;Full-Stack &amp; E-Commerce&apos;</span>,{'\n'}
                  {'  '}stack: [<span className="text-[#E9E4D8]">&apos;Shopify&apos;</span>,{' '}
                  <span className="text-[#E9E4D8]">&apos;İKAS&apos;</span>,{' '}
                  <span className="text-[#E9E4D8]">&apos;React&apos;</span>,{' '}
                  <span className="text-[#E9E4D8]">&apos;AI&apos;</span>],{'\n'}
                  {'  '}base: <span className="text-[#25D366]">&apos;Fatih / İstanbul&apos;</span>,{'\n'}
                  {'  '}focus: <span className="text-[#FF5B1F]">&apos;A-to-Z Digital Systems&apos;</span>,{'\n'}
                  {'};'}
                </code>
              </pre>
            </div>

            {/* Natural-Color Studio Cutout Portrait with Smooth Parallax */}
            <div
              ref={portraitRef}
              className="relative z-10 w-full flex justify-center items-end pt-28 sm:pt-32 transition-transform duration-200 ease-out"
            >
              <img
                src={poses[activePose].src}
                alt="Samer Allaham"
                width="460"
                height="560"
                className="w-[300px] sm:w-[370px] lg:w-[430px] h-auto max-h-[540px] object-contain object-bottom drop-shadow-[0_24px_38px_rgba(5,10,28,0.85)] select-none"
                draggable={false}
              />
            </div>

            {/* Bottom Pose Switcher Pill Rail */}
            <div
              className={`relative z-20 -mt-5 mb-5 lg:mb-6 flex items-center gap-1 bg-[#050A1C]/95 border border-[#E9E4D8]/25 p-1 ${
                isAr ? 'flex-row-reverse' : ''
              }`}
            >
              <span className="ss-mono text-[10px] text-[#A6B2D0] px-2.5 hidden sm:inline-flex items-center gap-1">
                <Code2 size={11} className="text-[#FF5B1F]" />
                MOD:
              </span>
              {poses.map((pose, idx) => (
                <button
                  key={pose.src}
                  type="button"
                  onClick={() => setActivePose(idx)}
                  className={`ss-mono px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    activePose === idx
                      ? 'bg-[#FF5B1F] text-[#050A1C]'
                      : 'text-[#A6B2D0] hover:text-[#E9E4D8] hover:bg-[#101C45]'
                  }`}
                >
                  {pose.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-16">
        {/* High-Density GEO & AI Overview Technical Competency Table */}
        <div className="mb-16 bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8">
          <div className="mb-6 text-start">
            <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-flex items-center gap-1.5 mb-3">
              <Sparkles size={12} />
              {lang === 'tr'
                ? 'TEKNİK YETKİNLİK MATRİSİ'
                : lang === 'ar'
                ? 'مصفوفة الكفاءات التقنية'
                : 'TECHNICAL COMPETENCY MATRIX'}
            </span>
            <h3 className="ss-display text-2xl sm:text-3xl font-black text-[#E9E4D8]">
              {lang === 'tr'
                ? 'Mühendislik Deneyimi ve Teknoloji Yığını'
                : lang === 'ar'
                ? 'الخبرات الهندسية ومجموعة التقنيات المعتمدة'
                : 'Engineering Expertise & Technology Stack'}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-y border-[#E9E4D8]/25 bg-[#101C45] text-[#E9E4D8]">
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Alan' : lang === 'ar' ? 'المجال' : 'Domain'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Teknoloji & Araçlar' : lang === 'ar' ? 'التقنيات والأدوات' : 'Technologies & Frameworks'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                    {lang === 'tr' ? 'Uygulama Seviyesi' : lang === 'ar' ? 'مستوى التطبيق' : 'Production Proficiency'}
                  </th>
                  <th className="p-3.5 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {lang === 'tr' ? 'Canlı Proje Örnekleri' : lang === 'ar' ? 'أمثلة واقعية' : 'Live References'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr' ? 'E-Ticaret Mimarisi' : lang === 'ar' ? 'بنية التجارة الإلكترونية' : 'E-Commerce Architecture'}
                  </td>
                  <td className="p-3.5 ss-mono">Shopify Liquid, İKAS API, Custom Checkout, Webhooks</td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr' ? 'Kıdemli / Uzman' : lang === 'ar' ? 'خبير أول' : 'Senior Specialist'}
                  </td>
                  <td className="p-3.5">AIO Coffee, Moda Butiği</td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr' ? 'Ön Yüz Geliştirme (Frontend)' : lang === 'ar' ? 'تطوير الواجهات (Frontend)' : 'Frontend Engineering'}
                  </td>
                  <td className="p-3.5 ss-mono">React, Next.js, Tailwind CSS, TypeScript, Vite</td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr' ? 'İleri Düzey' : lang === 'ar' ? 'مستوى متقدم' : 'Advanced Production'}
                  </td>
                  <td className="p-3.5">Nourla, Taam Club</td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr' ? 'Arka Yüz & API (Backend)' : lang === 'ar' ? 'الخلفية البرمجية والربط' : 'Backend & Integrations'}
                  </td>
                  <td className="p-3.5 ss-mono">Node.js, Express, PostgreSQL, REST & GraphQL, Trendyol API</td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr' ? 'İleri Düzey' : lang === 'ar' ? 'مستوى متقدم' : 'Production Robust'}
                  </td>
                  <td className="p-3.5">Çok Kanallı Stok Entegrasyonları</td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="p-3.5 font-bold text-[#E9E4D8]">
                    {lang === 'tr' ? 'Yapay Zeka & Otomasyon' : lang === 'ar' ? 'الذكاء الاصطناعي والأتمتة' : 'AI & Workflow Automation'}
                  </td>
                  <td className="p-3.5 ss-mono">OpenAI API, Gemini API, AI Content Engine, Prompt Engineering</td>
                  <td className="p-3.5 ss-mono font-bold text-[#FF5B1F]">
                    {lang === 'tr' ? 'Uygulayıcı & Entegratör' : lang === 'ar' ? 'خبير تكامل وأتمتة' : 'Practitioner & Integrator'}
                  </td>
                  <td className="p-3.5">E-Ticaret AI Ürün İçerik Motoru</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Technical Focus Grid */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {skillGroups.map((group, i) => (
              <div
                key={i}
                className="bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F]/70 p-6 flex flex-col gap-4 transition-colors"
              >
                <h3 className="ss-display text-xl font-black text-[#E9E4D8] flex items-center gap-2.5">
                  <span className="ss-mono text-[11px] font-bold text-[#050A1C] bg-[#FF5B1F] px-2 py-0.5">
                    0{i + 1}
                  </span>
                  {group.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {group.items.map((item, idx) => (
                    <li key={idx} className="ss-mono text-xs text-[#A6B2D0] flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#FF5B1F] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Work Principles Section */}
        <div className="border-t border-[#E9E4D8]/20 pt-16">
          <div className="text-center mb-12 flex flex-col items-center gap-2.5">
            <span className="ss-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF5B1F]">
              {lang === 'tr' ? 'ÇALIŞMA İLKELERİ' : lang === 'ar' ? 'مبادئ العمل' : 'ENGINEERING PRINCIPLES'}
            </span>
            <h2 className="ss-display text-4xl sm:text-5xl font-black text-[#E9E4D8] tracking-tight">
              {t('about_page.values_title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-start">
            {Array.isArray(values) &&
              values.map((val, idx) => (
                <div
                  key={idx}
                  className="p-7 bg-[#0A1330] border border-[#E9E4D8]/20 hover:border-[#FF5B1F]/70 flex flex-col gap-4 transition-colors"
                >
                  <div className="w-11 h-11 bg-[#101C45] border border-[#FF5B1F]/50 flex items-center justify-center text-[#FF5B1F]">
                    {idx === 0 ? <Compass size={20} /> : idx === 1 ? <Award size={20} /> : <GraduationCap size={20} />}
                  </div>
                  <h3 className="ss-display text-2xl font-black text-[#E9E4D8]">{val.title}</h3>
                  <p className="text-[#A6B2D0] text-sm leading-relaxed">{val.desc}</p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
