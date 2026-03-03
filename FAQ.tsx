import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does Subbie see my subscriptions?",
      a: "Subbie gives you two paths: manual input for maximum privacy, or secure tool connections to automatically sync and identify your SaaS stack. You always have full control over what is tracked."
    },
    {
      q: "Is my financial data secure?",
      a: "Yes. Subbie uses bank-grade encryption and never sells your data to third parties. We are founders ourselves and built this with a privacy-first mentality."
    },
    {
      q: "Can I track annual and monthly plans?",
      a: "Absolutely. Subbie's engine automatically handles different billing cycles, converting everything into a clear 'monthly burn' figure while maintaining accurate renewal alerts."
    },
    {
      q: "What if I have more tools than my plan allows?",
      a: "You can easily upgrade your plan as your startup grows. Our Scale plan offers unlimited tracking for high-growth teams with complex tool stacks."
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] mb-4 block">FAQ</span>
            <h2 className="text-4xl font-black text-slate-900 font-display tracking-tight leading-tight">Common Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:border-slate-300 transition-all">
                <button onClick={() => setOpenIndex(openIndex === idx ? null : idx)} className="w-full flex items-center justify-between p-6 text-left">
                  <span className="font-bold text-slate-900 text-sm md:text-base">{faq.q}</span>
                  <div className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}>
                    <ChevronDown size={18} className="text-slate-400" />
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  <div className="px-6 pb-6 text-slate-500 text-sm md:text-base font-medium leading-relaxed border-t border-slate-100 pt-5">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
