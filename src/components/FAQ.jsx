import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';

export default function FAQ({ items }) {
  const { t } = useTranslation();
  const [activeIdx, setActiveIdx] = useState(null);

  const defaultItems = t('faq.items', { returnObjects: true }) || [];
  const faqItems = items || defaultItems;

  const toggleAccordion = (idx) => {
    setActiveIdx(activeIdx === idx ? null : idx);
  };

  if (!Array.isArray(faqItems) || faqItems.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-3">
      {faqItems.map((item, idx) => {
        const isOpen = activeIdx === idx;
        return (
          <div
            key={idx}
            className={`border ${
              isOpen ? 'border-[#FF5B1F]' : 'border-[#E9E4D8]/20'
            } bg-[#0A1330] transition-colors duration-200 overflow-hidden text-start`}
          >
            <button
              type="button"
              onClick={() => toggleAccordion(idx)}
              className="w-full px-6 py-5 flex justify-between items-center text-start gap-4 hover:bg-[#101C45]/70 transition-colors focus:outline-none cursor-pointer"
            >
              <span className="font-semibold text-sm sm:text-base text-[#E9E4D8] leading-snug">
                {item.q}
              </span>
              <span
                className={`w-8 h-8 flex items-center justify-center flex-shrink-0 transition-colors border ${
                  isOpen
                    ? 'bg-[#FF5B1F] border-[#FF5B1F] text-[#050A1C]'
                    : 'bg-[#101C45] border-[#E9E4D8]/20 text-[#E9E4D8]'
                }`}
              >
                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
              </span>
            </button>

            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen
                  ? 'max-h-[380px] border-t border-[#E9E4D8]/15 bg-[#101C45]/60 opacity-100'
                  : 'max-h-0 opacity-0'
              }`}
            >
              <p className="px-6 py-5 text-[#A6B2D0] text-sm leading-relaxed">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
