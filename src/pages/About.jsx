import { useTranslation } from 'react-i18next';
import { Award, GraduationCap, Compass } from 'lucide-react';
import SEO from '../components/SEO';

export default function About() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';

  const values = t('about_page.values', { returnObjects: true }) || [];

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
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
      <SEO
        title={t('nav.about')}
        description={t('about_page.bio')}
        keywords="samer allaham, e ticaret uzmanı, shopify yazılımcı, ikas uzmanı, yazılım geliştirici, fatih web tasarımcı"
      />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Biography Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-16 border-b border-[#E9E4D8]/20 mb-16">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em] w-fit">
              <Award size={13} />
              <span>
                {lang === 'tr' ? '05 / MÜHENDİS PROFİLİ' : lang === 'ar' ? '05 / نبذة عن المهندس' : '05 / ENGINEER PROFILE'}
              </span>
            </div>
            <h1 className="ss-display text-5xl sm:text-6xl lg:text-7xl font-black text-[#E9E4D8] tracking-tight leading-[0.94]">
              {t('about_page.title')}
            </h1>
            <h2 className="ss-mono text-sm sm:text-base font-bold text-[#FF5B1F] tracking-wide uppercase">
              {t('about_page.subtitle')}
            </h2>
            <p className="text-[#A6B2D0] text-base md:text-lg leading-relaxed max-w-2xl">
              {t('about_page.bio')}
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#0A1330] border border-[#FF5B1F]/60 p-7 flex flex-col gap-5 w-full text-start">
            <div className="w-36 h-36 overflow-hidden border-2 border-[#FF5B1F] bg-[#101C45] mx-auto">
              <img
                src="/avatar.webp"
                alt="Samer Allaham"
                width="144"
                height="144"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="text-center">
              <span className="ss-display font-black text-2xl text-[#E9E4D8] uppercase tracking-tight block">
                SAMER ALLAHAM
              </span>
              <span className="ss-mono text-[10px] font-bold text-[#FF5B1F] tracking-[0.16em] block mt-1 uppercase">
                {lang === 'tr'
                  ? 'FULL-STACK MÜHENDİS & E-TİCARET'
                  : lang === 'ar'
                  ? 'مهندس برمجيات وتجارة إلكترونية'
                  : 'FULL-STACK & E-COMMERCE'}
              </span>
            </div>
            <div className="border-t border-[#E9E4D8]/15 pt-4 flex flex-col gap-2.5 text-xs text-[#A6B2D0]">
              <div className="flex justify-between gap-2">
                <span className="ss-mono uppercase">
                  {lang === 'tr' ? 'Konum:' : lang === 'ar' ? 'الموقع:' : 'Location:'}
                </span>
                <span className="font-bold text-[#E9E4D8]">İstanbul, Fatih / TR</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="ss-mono uppercase">
                  {lang === 'tr' ? 'Uzmanlık:' : lang === 'ar' ? 'التخصص:' : 'Specialization:'}
                </span>
                <span className="font-bold text-[#FF5B1F]">Shopify & İKAS & React</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="ss-mono uppercase">
                  {lang === 'tr' ? 'Deneyim:' : lang === 'ar' ? 'الخبرة:' : 'Experience:'}
                </span>
                <span className="ss-mono font-bold text-[#E9E4D8]">
                  5+ {lang === 'tr' ? 'Yıl' : lang === 'ar' ? 'سنوات' : 'Years'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* High-Density GEO & AI Overview Technical Competency Table */}
        <div className="mb-16 bg-[#0A1330] border border-[#E9E4D8]/20 p-6 sm:p-8">
          <div className="mb-6 text-start">
            <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-block mb-3">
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
