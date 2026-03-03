import React from 'react';
import { Plus, BarChart, Brain, Scissors } from 'lucide-react';

export const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 md:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32">
                <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
                    <span className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 block underline-offset-4">Process</span>
                    <h2 className="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 font-display tracking-tight leading-tight">Simple steps to <br /> subscription <span className="font-accent text-blue-600 font-normal italic">clarity</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    <Step
                        number="01"
                        icon={<Plus className="text-blue-600" />}
                        title="Add Your Stack"
                        desc="Input your SaaS subscriptions in seconds. Integration-free for maximum privacy."
                    />
                    <Step
                        number="02"
                        icon={<BarChart className="text-indigo-600" />}
                        title="See Your Real Burn"
                        desc="Instant monthly and yearly totals, visualized clearly in a high-fidelity dashboard."
                    />
                    <Step
                        number="03"
                        icon={<Brain className="text-purple-600" />}
                        title="Let AI Analyze"
                        desc="Subbie flags waste, overlaps, and optimization opportunities automatically."
                    />
                    <Step
                        number="04"
                        icon={<Scissors className="text-emerald-600" />}
                        title="Make Smarter Decisions"
                        desc="Cut what drains profit. Keep what builds value for your startup."
                    />
                </div>
            </div>
        </section>
    );
};

const Step = ({ number, icon, title, desc }: any) => (
    <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="mb-8 relative">
            <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] border border-slate-100 flex items-center justify-center shadow-inner group transition-all">
                {React.cloneElement(icon, { size: 24, className: `${icon.props.className} group-hover:scale-110 transition-transform` })}
            </div>
            <span className="absolute -top-3 -right-3 text-[40px] font-bold text-slate-900/5 select-none">{number}</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight font-display">{title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed font-medium">{desc}</p>
    </div>
);
