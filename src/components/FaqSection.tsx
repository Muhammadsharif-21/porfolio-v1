import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/portfolioData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<string | null>('01');

  const toggleItem = (index: string) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-section">
      <div className="max-w-4xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-primary">FAQ</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Questions teams ask.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Quick answers on availability, technical focus, and how to reach me.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {FAQS.map((item) => {
            const isOpen = openIndex === item.index;
            return (
              <div
                key={item.index}
                className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-gutter-md text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  <div className="flex items-center gap-gutter-md">
                    <span className="font-mono text-label-sm tabular-nums text-on-surface-variant shrink-0">
                      {item.index}
                    </span>
                    <span className="font-title text-title-lg text-on-surface">
                      {item.question}
                    </span>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-transform duration-state-change ${
                      isOpen
                        ? 'bg-accent text-on-accent rotate-45'
                        : 'bg-surface-dark text-on-surface-dark rotate-0'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-gutter-md pl-gutter-xl">
                    <p className="font-body text-body-md text-on-surface-variant">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
