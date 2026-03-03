import React from 'react';
import { Layers, Sparkles } from 'lucide-react';

export const CTASection = () => {
  return (
    <section className="bg-[#09090b] py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-900/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24">
          <div className="flex-1 text-center md:text-left">
            <span className="text-blue-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 block">Take Control</span>
            <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 leading-[1.1] font-display tracking-tight">
              Ready to Stop <br className="hidden md:block" /> Leaking <span className="font-accent text-blue-500 font-normal italic">Money?</span>
            </h2>
            <p className="text-base md:text-lg text-slate-400 mb-10 max-w-lg mx-auto md:mx-0 font-medium leading-relaxed">
              Subbie automates subscription intelligence so you can focus on building. No spreadsheets. No surprises. Total clarity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg active:scale-95 flex items-center gap-2">🚀 Start Free Trial</button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-sm rounded-xl transition-all active:scale-95">Book a Stack Audit</button>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <div className="bg-[#111113] border border-white/5 rounded-3xl shadow-2xl p-12 flex items-center justify-center aspect-square relative group">
              <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <Sparkles size={100} className="text-blue-500 opacity-20 group-hover:opacity-40 transition-all duration-700 group-hover:scale-110" />
              <div className="absolute bottom-10 left-10 right-10 bg-[#09090b] border border-white/10 p-5 rounded-2xl shadow-2xl transform group-hover:-translate-y-2 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs italic">S</div>
                  <div>
                    <p className="text-[10px] font-bold text-white leading-none mb-1">Subbie AI</p>
                    <p className="text-[8px] font-bold text-blue-400">Analysis complete</p>
                  </div>
                </div>
                <p className="text-[10px] font-bold text-slate-400">Identified $240/mo in savings for your infra stack.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
