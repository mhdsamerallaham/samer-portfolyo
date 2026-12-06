import React from 'react';
import { useTranslation } from 'react-i18next';
import { Zap } from 'lucide-react';

export default function DirectAnswerBox({ answer = '' }) {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  if (!answer) return null;

  const titleText = isArabic
    ? 'الإجابة المباشرة (Direct AI Answer)'
    : i18n.language === 'en'
    ? 'Direct Answer (Direct AI & Snippet Answer)'
    : 'Doğrudan Yanıt (Direct AI & Snippet Answer)';

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="p-4 sm:p-5 bg-[#101C45] border-s-2 border-[#FF5B1F] mb-6 text-start"
    >
      <div className="ss-mono flex items-center gap-2 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-wider mb-2">
        <Zap className="w-4 h-4" />
        {titleText}
      </div>
      <p className="text-[#E9E4D8] text-sm sm:text-base leading-relaxed">{answer}</p>
    </div>
  );
}
