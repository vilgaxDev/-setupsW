import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { FAQS } from '../data/constants';

interface FaqProps {
  contactNumber: string;
}

export const FaqSection: React.FC<FaqProps> = ({ contactNumber }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const cleanPhone = contactNumber.replace(/[^0-9]/g, '');

  return (
    <section id="faqs" className="py-20 dark:bg-slate-900/30 bg-slate-50/70 border-b dark:border-slate-800 border-slate-200 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14 space-y-3">
          <div className="text-xs font-semibold dark:text-teal-400 text-emerald-700 tracking-wider uppercase">
            Questions & Answers
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            Frequently Asked Questions
          </h2>
          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base leading-relaxed">
            Everything you need to know about setting up Nuricha WhatsApp commerce for your business.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-xs overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <span className="text-sm sm:text-base font-bold dark:text-white text-slate-900 font-heading">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 dark:text-teal-400 text-emerald-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm dark:text-slate-300 text-slate-600 leading-relaxed border-t dark:border-slate-800/60 border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="mt-10 p-6 rounded-2xl dark:bg-slate-950 bg-white border dark:border-teal-900/40 border-slate-200 shadow-md text-center space-y-3">
          <h4 className="text-base font-bold dark:text-white text-slate-900 font-heading">
            Have a specific requirement or question?
          </h4>
          <p className="text-xs dark:text-slate-400 text-slate-600 max-w-md mx-auto leading-relaxed">
            Ken Vilgax is available to answer technical questions about WhatsApp Business API, inventory sync, and custom catalog setup.
          </p>
          <div>
            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                'Hi Ken Vilgax! I read the FAQ on Nuricha and have a question about how this would work for my store.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ask Ken Directly on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
