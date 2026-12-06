import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertTriangle, MessageSquare, Send } from 'lucide-react';

/**
 * Chapter 6 Finale CTA + Contact Form
 * Preserves the EXACT EmailJS service_id, template_id, user_id, and template_params
 * from src/components/ContactForm.jsx, plus the existing WhatsApp number (+905394611684).
 */
export default function ShutterCta({ lang, copy }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [platform, setPlatform] = useState('not_sure');
  const [budget, setBudget] = useState('tier1');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorState, setErrorState] = useState(false);

  const waHref =
    'https://wa.me/905394611684?text=' +
    encodeURIComponent(
      lang === 'ar'
        ? 'مرحباً سامر، أود مناقشة مشروع متجري الإلكتروني.'
        : lang === 'en'
        ? 'Hi Samer, I would like to discuss my e-commerce / web project.'
        : 'Merhaba Samer, e-ticaret / web projem için görüşmek istiyorum.'
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorState(false);

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_18xug9v',
          template_id: 'template_09f1lha',
          user_id: '50-13_kP15j3mN1YQ',
          template_params: {
            name,
            email,
            phone,
            website,
            platform,
            budget,
            message,
          },
        }),
      });

      if (response.ok) {
        setSuccess(true);
        setName('');
        setEmail('');
        setPhone('');
        setWebsite('');
        setMessage('');
      } else {
        setErrorState(true);
      }
    } catch {
      setErrorState(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="ss-finale"
      className="relative z-20 min-h-[92vh] flex items-center py-24 sm:py-32 border-t-2 border-[#E9E4D8]/25"
    >
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left doorway headline + WhatsApp */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-start">
            <div className="inline-flex items-center gap-2 ss-mono text-xs text-[#FF5B1F] uppercase">
              <span className="w-2.5 h-2.5 bg-[#FF5B1F] inline-block" />
              <span>06 // {copy.chapters.finaleTag}</span>
            </div>

            <h2 className="ss-display text-[clamp(3.2rem,8.5vw,7.4rem)] text-[#E9E4D8] leading-[0.88]">
              {copy.chapters.finaleTitle}
            </h2>

            <p className="text-base sm:text-lg text-[#A6B2D0] max-w-xl leading-relaxed">
              {copy.chapters.finaleSub}
            </p>

            {/* Direct WhatsApp channel */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ss-btn-primary px-6 py-4 text-sm uppercase"
              >
                <MessageSquare size={17} />
                <span>{copy.chapters.ctaWhatsapp}</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href="mailto:samerallaham3@gmail.com"
                className="ss-btn-ghost px-5 py-4 text-sm ss-mono"
              >
                samerallaham3@gmail.com
              </a>
            </div>

            {/* SLA brutalist strip */}
            <div className="grid grid-cols-2 gap-0 border border-[#E9E4D8]/22 bg-[#0A1330]/85 mt-4 max-w-md">
              <div className="p-4 border-e border-[#E9E4D8]/22">
                <div className="ss-mono text-[10px] text-[#A6B2D0] uppercase">WHATSAPP SLA</div>
                <div className="ss-display text-3xl text-[#E9E4D8] mt-1">&lt; 15 MIN</div>
              </div>
              <div className="p-4">
                <div className="ss-mono text-[10px] text-[#A6B2D0] uppercase">EMAIL / AUDIT</div>
                <div className="ss-display text-3xl text-[#FF5B1F] mt-1">&lt; 24 HRS</div>
              </div>
            </div>
          </div>

          {/* Right brutalist EmailJS form */}
          <div className="lg:col-span-6 bg-[#0A1330]/92 border-2 border-[#E9E4D8]/28 p-6 sm:p-8 text-start">
            {success ? (
              <div
                role="status"
                className="py-12 flex flex-col items-start gap-4"
                data-testid="ss-form-success"
              >
                <CheckCircle2 size={36} className="text-[#FF5B1F]" />
                <h3 className="ss-display text-4xl text-[#E9E4D8]">{copy.form.successTitle}</h3>
                <p className="text-sm text-[#A6B2D0]">{copy.form.successDesc}</p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="ss-btn-ghost px-5 py-2.5 text-xs uppercase mt-2"
                >
                  {copy.form.retry}
                </button>
              </div>
            ) : errorState ? (
              <div role="alert" className="py-12 flex flex-col items-start gap-4">
                <AlertTriangle size={36} className="text-[#FF5B1F]" />
                <h3 className="ss-display text-4xl text-[#E9E4D8]">{copy.form.errorTitle}</h3>
                <p className="text-sm text-[#A6B2D0]">{copy.form.errorDesc}</p>
                <div className="flex flex-wrap gap-3 mt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ss-btn-primary px-5 py-2.5 text-xs uppercase"
                  >
                    WhatsApp ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setErrorState(false)}
                    className="ss-btn-ghost px-5 py-2.5 text-xs uppercase"
                  >
                    {copy.form.retry}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" data-testid="ss-contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                      {copy.form.name} *
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] focus:border-[#FF5B1F]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                      {copy.form.email} *
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] focus:border-[#FF5B1F]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                      {copy.form.phone}
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] focus:border-[#FF5B1F]"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                      {copy.form.website}
                    </span>
                    <input
                      type="text"
                      name="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://"
                      className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] placeholder:text-[#A6B2D0]/45 focus:border-[#FF5B1F]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                      {copy.form.platform}
                    </span>
                    <select
                      name="platform"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] focus:border-[#FF5B1F]"
                    >
                      <option value="not_sure">Shopify / İKAS / Custom</option>
                      <option value="shopify">Shopify</option>
                      <option value="ikas">İKAS</option>
                      <option value="custom">Custom React / Next.js</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                      {copy.form.budget}
                    </span>
                    <select
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] focus:border-[#FF5B1F]"
                    >
                      <option value="tier1">10k – 25k TL</option>
                      <option value="tier2">25k – 50k TL</option>
                      <option value="tier3">50k – 100k TL+</option>
                      <option value="monthly">Aylık Yönetim / Retainer</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="ss-mono text-[10px] uppercase text-[#A6B2D0]">
                    {copy.form.message} *
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="bg-[#050A1C] border border-[#E9E4D8]/26 px-3.5 py-2.5 text-sm text-[#E9E4D8] focus:border-[#FF5B1F]"
                  />
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="ss-btn-primary w-full py-3.5 text-sm uppercase mt-1 disabled:opacity-60"
                >
                  <Send size={15} />
                  <span>{loading ? copy.form.sending : copy.form.submit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
