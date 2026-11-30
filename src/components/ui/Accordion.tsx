import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  tone?: 'dark' | 'light';
}

export function Accordion({ items, tone = 'light' }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isDark = tone === 'dark';

  return (
    <div
      className={`divide-y rounded-xl border ${
        isDark
          ? 'divide-slate-800 border-slate-800 bg-[#111B2E]/80'
          : 'divide-slate-200 border-slate-200 bg-white'
      }`}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const triggerId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium transition-colors cursor-pointer sm:px-6 ${
                  isDark
                    ? 'text-[#F8FAFC] hover:text-[#38BDF8]'
                    : 'text-[#0B1220] hover:text-[#2563EB]'
                }`}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  } ${isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={`px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:text-base ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
