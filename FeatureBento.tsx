import React from 'react';
import {
  Check, Cpu, DollarSign, Brain, BarChart3, Clock,
  LineChart, Sparkles, TrendingDown, Layers
} from 'lucide-react';

export const FeatureBento = () => {
  return (
    <section id="features" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <span className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 block underline-offset-4">Capabilities</span>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 font-display tracking-tight leading-tight">The complete <span className="font-accent text-blue-600 font-normal">intelligence</span> <br /> layer for startup stacks</h2>
          <p className="text-base md:text-lg text-slate-500 leading-relaxed font-medium">
            Subbie provides the visibility you need to scale your startup without the hidden costs of SaaS sprawl.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <BentoCard
            title="Real-Time Burn Visibility"
            desc="See total monthly & yearly SaaS spend instantly. No more manual tracking across multiple credit cards."
            icon={<DollarSign className="text-emerald-500" />}
          />
          <BentoCard
            title="Category-Level Insights"
            desc="Break down spend by development, marketing, infra, and design. Know exactly where your runway is going."
            icon={<BarChart3 className="text-blue-500" />}
            isVisual
          />
        </div>

        {/* Featured Card - AI Optimization */}
        <div className="bg-white rounded-[2rem] border border-slate-200/80 shadow-sm p-8 md:p-14 overflow-hidden hover:shadow-xl transition-all duration-500 group relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles size={120} className="text-blue-600" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">
                <Brain size={12} /> AI Insight
              </div>
              <h3 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-6 font-display tracking-tight leading-tight">AI <span className="font-accent text-blue-600 font-normal">Optimization</span> <br /> Engine</h3>
              <p className="text-base md:text-lg text-slate-500 mb-10 leading-relaxed font-medium">
                Our engine automatically detects overlapping tools and unused subscriptions. Stop paying for duplicate seats before they scale.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold text-slate-900 text-sm">
                  <div className="bg-emerald-50 text-emerald-600 p-1 rounded-full"><Check size={14} /></div>
                  Identify overlapping AI tool sets
                </li>
                <li className="flex items-center gap-3 font-bold text-slate-900 text-sm">
                  <div className="bg-emerald-50 text-emerald-600 p-1 rounded-full"><Check size={14} /></div>
                  Flag abandoned $20/mo "ghost" subs
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 shadow-inner relative overflow-hidden h-64 flex flex-col justify-center">
              <div className="space-y-3 relative z-10">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between transform -rotate-1 group-hover:rotate-0 transition-transform">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xs">C</div>
                    <div>
                      <p className="text-xs font-black text-slate-900 leading-none mb-1">Cursor Pro</p>
                      <p className="text-[10px] font-bold text-slate-400">Overlap detected</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-red-500">-$20/mo</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between transform rotate-1 group-hover:rotate-0 transition-transform">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-black text-xs">V</div>
                    <div>
                      <p className="text-xs font-black text-slate-900 leading-none mb-1">Vercel</p>
                      <p className="text-[10px] font-bold text-slate-400">Zero usage last 30d</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-red-500">-$40/mo</p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent z-20"></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <BentoCard
            title="Renewal Awareness"
            desc="Never get surprised by yearly charges again. Custom alerts 7 days before any major renewal hits."
            icon={<Clock className="text-orange-500" />}
          />
          <BentoCard
            title="Future Burn Forecast"
            desc="Project your annual spend before it impacts your runway. Budget accurately for your next hire."
            icon={<LineChart className="text-indigo-500" />}
          />
        </div>
      </div>
    </section>
  );
};

const BentoCard = ({ title, desc, icon, isVisual = false }: any) => (
  <div className="bg-white p-8 md:p-10 rounded-[2rem] border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group h-full">
    <div className="w-full bg-slate-50 rounded-xl p-6 mb-8 border border-slate-100 h-48 flex items-center justify-center overflow-hidden shadow-inner group-hover:bg-slate-100 transition-colors">
      {isVisual ? (
        <div className="flex flex-col gap-2 w-full max-w-[180px]">
          <div className="flex items-center gap-2">
            <div className="h-2 flex-1 bg-blue-600 rounded-full"></div>
            <span className="text-[9px] font-black text-slate-400 w-12 text-right">Infra</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2/3 bg-indigo-500 rounded-full"></div>
            <span className="text-[9px] font-black text-slate-400 w-12 text-right">Dev</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-1/2 bg-purple-500 rounded-full"></div>
            <span className="text-[9px] font-black text-slate-400 w-12 text-right">AI</span>
          </div>
        </div>
      ) : (
        <div className="bg-white shadow-xl p-6 rounded-2xl border border-slate-200 transform group-hover:scale-110 transition-transform duration-500">
          {icon ? React.cloneElement(icon, { size: 32 }) : <DollarSign size={32} className="text-blue-500" />}
        </div>
      )}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight font-display">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed font-medium">{desc}</p>
  </div>
);
