import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/businessData';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="duk"
      className="py-16 sm:py-20 lg:py-24 border-b border-[rgba(48,45,41,0.10)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#4F634F] mb-3">
              Dažniausiai užduodami klausimai
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] font-medium text-[#302D29]">
              Ką verta žinoti prieš vizitą
            </h2>
            <p className="mt-4 text-sm leading-[1.68] text-[#5F5A52]">
              Jei turite papildomų klausimų apie augintinio kailį ar pasiruošimą, visada galite pasitarti telefonu.
            </p>
          </div>

          <div className="lg:col-span-8 salon-card divide-y divide-[rgba(48,45,41,0.10)] overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F8F3EA]/70 transition-colors cursor-pointer"
                    >
                      <span className="font-editorial text-lg sm:text-xl font-medium text-[#302D29]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4F634F] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 pb-6 pt-1 text-sm sm:text-[15px] leading-[1.72] text-[#5F5A52]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
