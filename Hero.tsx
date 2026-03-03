import {
  UploadCloud, ShieldCheck, Globe, Cpu, Search, Bell, Cloud, User,
  Settings, Mail, MessageSquare, AppWindow, StickyNote, Trash2,
  Camera, PenTool, Play, Image, Layers, Box, Type, BookOpen,
  ChevronRight, MoreHorizontal, Apple, Zap, TrendingUp, DollarSign,
  AlertTriangle, Filter, Sparkles
} from 'lucide-react';
import { ChatGPT, Claude, Cursor, Figma, Vercel, Stripe } from './Logos';

export const Hero = () => {
  const LogoSet = () => (
    <div className="flex items-center gap-12 md:gap-20 px-8 md:px-12">
      <ChatGPT />
      <Claude />
      <Cursor />
      <Figma />
      <Vercel />
      <Stripe />
    </div>
  );

  return (
    <div id="home" className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden bg-[#f7f8f9]">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-[0.3] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 relative z-10 text-center">
        {/* Release Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/60 shadow-sm text-slate-600 text-[10px] md:text-xs font-bold mb-8 transition-all hover:border-slate-300 backdrop-blur-sm">
          <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500"></span>
          NEW: AI BURN FORECASTING RELEASED
          <span className="text-slate-300">•</span>
          <a href="#" className="hover:text-blue-600 transition-colors underline decoration-slate-200 underline-offset-4">Read more &rarr;</a>
        </div>

        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-24">
          <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-6 block">The Founder's Stack Layer</span>
          <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 mb-8 leading-[1.05] tracking-tight font-display">
            AI Subscription <br /> <span className="font-accent text-blue-600 font-normal normal-case tracking-normal italic">Intelligence</span> for Builders
          </h1>
          <p className="text-base md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Take control of your SaaS spend, see every subscription, and get AI-driven insights that stop wasted money before it happens.
          </p>
        </div>
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2">
            🚀 Start Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-all shadow-sm active:scale-95">
            📊 View Demo
          </button>
        </div>

        {/* Trust Line */}
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-16">
          Managing stack for builders on Figma, Vercel, Stripe, Notion, and more.
        </p>

        {/* High-Fidelity MacBook Mockup */}
        <div className="relative max-w-5xl mx-auto mt-12">
          {/* External Laptop Frame Shadow */}
          <div className="absolute -inset-4 bg-blue-500/5 blur-3xl rounded-[3rem]"></div>

          <div className="rounded-[2.5rem] border-[12px] border-slate-900 bg-slate-900 shadow-[0_48px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden relative">
            {/* macOS Top System Menu Bar */}
            <div className="h-7 bg-white/20 backdrop-blur-md border-b border-black/5 flex items-center px-4 justify-between z-50 text-[10px] font-medium text-slate-800">
              <div className="flex items-center gap-4">
                <Apple size={12} className="fill-current" />
                <span className="font-bold">Subbie Dashboard</span>
                <span className="hidden sm:inline opacity-60">File</span>
                <span className="hidden sm:inline opacity-60">Edit</span>
                <span className="hidden sm:inline opacity-60">Analyze</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="opacity-70">Burn Alert: $240/mo spike detected</span>
                <Globe size={11} />
                <span className="opacity-70">Thu 11:22</span>
                <Settings size={11} />
              </div>
            </div>

            <div className="bg-[#eef2f8] flex flex-col relative text-left select-none aspect-[16/10]">

              {/* App Internal Header Section */}
              <div className="h-14 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 flex items-center px-4 justify-between z-30">
                <div className="flex items-center gap-2 w-1/4">
                  <div className="flex gap-2 ml-1">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56] border border-black/5 shadow-inner"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-black/5 shadow-inner"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f] border border-black/5 shadow-inner"></div>
                  </div>
                </div>

                <div className="flex items-center gap-8 text-[11px] font-bold text-slate-500">
                  <span className="text-blue-600 border-b-2 border-blue-600 py-4 transition-colors">Subscriptions</span>
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">Analytics</span>
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">Forecasting</span>
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">AI Insights</span>
                </div>

                <div className="flex items-center gap-4 w-1/4 justify-end">
                  <div className="relative">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search tools..."
                      readOnly
                      className="bg-slate-100/80 border border-slate-200/50 rounded-lg py-1.5 pl-8 pr-2 w-36 text-[10px] focus:outline-none placeholder:text-slate-400"
                    />
                  </div>
                  <div className="relative">
                    <Sparkles size={14} className="text-blue-500" />
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border-2 border-white flex items-center justify-center text-[6px] text-white font-bold">1</div>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-slate-200 border border-white overflow-hidden shadow-sm flex items-center justify-center">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <div className="flex flex-1 overflow-hidden relative">
                {/* Sidebar */}
                <div className="w-52 bg-white/40 backdrop-blur-md border-r border-slate-200/50 p-5 flex flex-col gap-8">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Stack</h4>
                    <ul className="space-y-1">
                      <li className="bg-blue-50/80 text-blue-700 px-3 py-2 rounded-xl text-[11px] font-bold flex items-center gap-2.5 shadow-sm border border-blue-100/50">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div> active tools
                      </li>
                      <SidebarItem icon={<TrendingUp size={12} />} label="Usage reports" />
                      <SidebarItem icon={<DollarSign size={12} />} label="Invoices" />
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Categories</h4>
                    <ul className="space-y-1 text-slate-500 text-[11px] font-bold">
                      <SidebarItem icon={<Cpu size={12} />} label="AI Tools" />
                      <SidebarItem icon={<Cloud size={12} />} label="Infrastructure" />
                      <SidebarItem icon={<Layers size={12} />} label="Design" />
                      <SidebarItem icon={<Zap size={12} />} label="Productivity" />
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">System</h4>
                    <SidebarItem icon={<AlertTriangle size={12} />} label="Burn Alerts" />
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto p-8 bg-slate-50/40">
                  {/* Secondary Tabs */}
                  <div className="flex items-center gap-10 mb-8 text-[12px] font-bold text-slate-400 border-b border-slate-200 pb-2">
                    <span className="text-slate-900 border-b-2 border-blue-600 pb-2 -mb-2">All Subscriptions</span>
                    <span className="hover:text-slate-600 cursor-pointer">Monthly</span>
                    <span className="hover:text-slate-600 cursor-pointer">Yearly</span>
                    <span className="hover:text-slate-600 cursor-pointer text-red-500">Wasted Spend</span>
                  </div>

                  {/* AI Insights Banner Card */}
                  <div className="relative rounded-[2rem] overflow-hidden mb-10 h-44 bg-gradient-to-br from-[#eef2ff] via-[#f0f4ff] to-[#f5f8ff] border border-white shadow-sm flex items-center p-10 group/banner">
                    <div className="relative z-10 max-w-sm">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-6 h-6 bg-blue-600 rounded shadow-md flex items-center justify-center text-white font-black text-[12px] tracking-tighter">AI</div>
                        <span className="font-extrabold text-slate-800 text-[15px]">Optimization Engine</span>
                      </div>
                      <p className="text-[11px] text-slate-600 mb-6 leading-relaxed font-medium">We found that your <strong>Cursor</strong> and <strong>Claude</strong> subscriptions are both tracking the same team seats. Save $40/mo by consolidating.</p>
                      <button className="bg-blue-600 text-white px-6 py-2 rounded-full text-[11px] font-black shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all hover:-translate-y-0.5 active:translate-y-0">Apply Optimization</button>
                    </div>
                    {/* Abstract Visual Elements */}
                    <div className="absolute right-12 top-0 bottom-0 flex items-center gap-4 pointer-events-none group-hover/banner:scale-105 transition-transform duration-700">
                      <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-indigo-500 rounded-full blur-2xl opacity-20"></div>
                      <div className="w-24 h-24 bg-blue-500 rounded-full shadow-2xl shadow-blue-500/40 opacity-80 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/20 rounded-full border border-white/30 backdrop-blur-sm"></div>
                      </div>
                      <Sparkles className="w-16 h-16 text-blue-400 opacity-20 rotate-12" />
                    </div>
                  </div>

                  {/* App List Section */}
                  <div className="flex items-center justify-between mb-5">
                    <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">High Burn Subscriptions</h5>
                    <span className="text-[10px] font-bold text-slate-400">Total Monthly: $742.00</span>
                  </div>
                  <div className="bg-white/80 rounded-[1.5rem] border border-slate-200/50 shadow-sm overflow-hidden mb-10 backdrop-blur-sm">
                    <div className="divide-y divide-slate-100">
                      <AppListItem icon="V" name="Vercel (Pro Plan)" status="Auto-Renewing" statusColor="text-emerald-500" price="$20/mo" color="bg-black" textColor="text-white" />
                      <AppListItem icon="F" name="Figma (Design Core)" status="Action Needed" statusColor="text-red-500" price="$45/mo" color="bg-[#a259ff]" textColor="text-white" hasAction actionLabel="Optimized Seat" />
                      <AppListItem icon="S" name="Stripe (Infrastructure)" status="Active" price="$0.00 (Fees)" color="bg-[#635bff]" textColor="text-white" />
                    </div>
                  </div>

                  {/* App Grid Section */}
                  <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-5">Unused AI Tools</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-32">
                    <AppGridItem icon="C" name="Claude Pro" price="$20/mo" color="bg-[#d97757]" textColor="text-white" desc="Last activity: 24 days ago." />
                    <AppGridItem icon="P" name="Perplexity" price="$20/mo" color="bg-[#20b2aa]" textColor="text-white" desc="Overlap detected with ChatGPT." />
                    <AppGridItem icon="G" name="GPT-Plus" price="$20/mo" color="bg-[#10a37f]" textColor="text-white" desc="Primary tool for 4 team members." />
                  </div>
                </div>
              </div>

              {/* macOS Dock (Taskbar) - High Fidelity Visuals */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-end z-40">
                <div className="px-4 py-3 bg-white/30 backdrop-blur-[40px] border border-white/40 rounded-[2rem] flex items-center gap-3 shadow-[0_30px_60px_rgba(0,0,0,0.15)] ring-1 ring-black/5 text-[12px] font-black text-slate-800">
                  <div className="flex flex-col items-center">
                    <span className="text-[8px] opacity-40 uppercase">Burn</span>
                    <span>$742</span>
                  </div>
                  <div className="w-px h-6 bg-black/10 mx-1"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-[8px] opacity-40 uppercase">Saved</span>
                    <span className="text-emerald-600">-$120</span>
                  </div>
                  <div className="w-px h-6 bg-black/10 mx-1"></div>
                  <div className="px-3 py-1 bg-white border border-slate-200 rounded-full">Optimize Now</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Logos Marquee Section */}
      <div className="mt-28 md:mt-36 text-center overflow-hidden">
        <p className="text-[10px] font-bold text-slate-400 mb-10 uppercase tracking-[0.4em] opacity-80 decoration-slate-200/50 underline-offset-[12px] underline">Every founder subscribes fast</p>
        <div className="marquee-container relative w-full overflow-hidden opacity-30 grayscale transition-all hover:opacity-60 hover:grayscale-0 duration-700">
          <div className="animate-marquee flex w-max text-slate-500">
            <LogoSet />
            <LogoSet />
          </div>
        </div>
        <p className="mt-12 text-slate-500 font-medium text-sm">$20 feels small… until your monthly burn hits $700+. <span className="text-slate-900 font-bold italic">Subbie shows you the truth.</span></p>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <li className="px-3 py-2 hover:bg-white/50 rounded-xl cursor-pointer transition-all flex items-center gap-3 group">
    <span className="text-slate-400 group-hover:text-blue-600">{icon}</span>
    {label}
  </li>
);

const AppListItem = ({ icon, name, status, statusColor = "text-slate-400", price, color, textColor, hasAction = false, actionLabel = "Open" }: any) => (
  <div className="flex items-center justify-between p-4 hover:bg-slate-50/50 transition-colors cursor-pointer group">
    <div className="flex items-center gap-5">
      <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center ${textColor} font-black text-[14px] shadow-lg shadow-black/5 ring-1 ring-black/10`}>{icon}</div>
      <div className="flex flex-col text-left">
        <span className="font-bold text-slate-800 text-[13px]">{name}</span>
        <span className="text-[10px] font-bold text-slate-400">{price}</span>
      </div>
    </div>
    <div className="flex items-center gap-10">
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${status === 'Active' || status === 'Auto-Renewing' ? 'bg-emerald-500' : 'bg-red-600'} shadow-[0_0_8px_rgba(16,185,129,0.3)]`}></div>
        <span className={`text-[10px] font-bold ${statusColor}`}>{status}</span>
      </div>
      <div className="flex items-center gap-3">
        <button className={`px-5 py-1.5 rounded-full text-[10px] font-black border transition-all ${hasAction ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'}`}>
          {hasAction ? actionLabel : 'Open'}
        </button>
        <MoreHorizontal size={14} className="text-slate-400 hover:text-slate-600" />
      </div>
    </div>
  </div>
);

const AppGridItem = ({ icon, name, price, color, textColor, desc }: any) => (
  <div className="bg-white/80 p-6 rounded-[2rem] border border-slate-200/50 shadow-sm flex flex-col items-center text-center group hover:shadow-xl hover:-translate-y-1 transition-all backdrop-blur-sm">
    <div className={`w-14 h-14 ${color} rounded-2xl mb-5 flex items-center justify-center ${textColor} font-black text-xl shadow-xl ring-1 ring-black/10 group-hover:scale-110 transition-transform duration-500`}>{icon}</div>
    <span className="font-extrabold text-slate-900 text-[14px] mb-1">{name}</span>
    <span className="text-[10px] font-bold text-slate-400 mb-3">{price}</span>
    <p className="text-[10px] text-slate-400 leading-relaxed font-medium mb-6">{desc}</p>
    <div className="flex items-center gap-2 w-full">
      <button className="flex-1 py-2 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-black text-slate-700 hover:bg-slate-100 transition-colors">Details</button>
      <div className="p-2 border border-slate-200 rounded-full hover:bg-slate-50 cursor-pointer">
        <MoreHorizontal size={12} className="text-slate-400" />
      </div>
    </div>
  </div>
);
