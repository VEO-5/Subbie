import React from 'react';
import { Twitter, Github } from 'lucide-react';

export const Footer = () => {
   return (
      <footer className="bg-white pt-20 pb-10 md:pt-32 md:pb-16 border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32">
            <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-12 md:gap-20">
               <div className="max-w-xs">
                  <div className="flex items-center gap-3 mb-6">
                     <span className="font-black text-2xl text-slate-900 font-display tracking-tight leading-none italic">Subbie</span>
                  </div>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                     AI Subscription Intelligence for Builders. Take control of your SaaS spend and stop wasted money before it happens.
                  </p>
               </div>

               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 md:gap-16 text-sm flex-1">
                  <div>
                     <h5 className="font-black text-slate-900 mb-5 uppercase tracking-wider text-xs">Product</h5>
                     <ul className="space-y-3 font-bold text-slate-500">
                        <li><a href="#features" className="hover:text-blue-600 transition-colors">Features</a></li>
                        <li><a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Insights</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Integrations</a></li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="font-black text-slate-900 mb-5 uppercase tracking-wider text-xs">Company</h5>
                     <ul className="space-y-3 font-bold text-slate-500">
                        <li><a href="#" className="hover:text-blue-600 transition-colors">About</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Changelog</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Email Us</a></li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="font-black text-slate-900 mb-5 uppercase tracking-wider text-xs">Legal</h5>
                     <ul className="space-y-3 font-bold text-slate-500">
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">Terms</a></li>
                        <li><a href="#" className="hover:text-blue-600 transition-colors">DPA</a></li>
                     </ul>
                  </div>
               </div>
            </div>
            <div className="border-t border-slate-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">© 2026 Subbie Inc. Built for builders.</p>
               <div className="flex gap-6">
                  <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors" aria-label="Twitter">
                     <Twitter size={18} />
                  </a>
                  <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors" aria-label="Github">
                     <Github size={18} />
                  </a>
               </div>
            </div>
         </div>
      </footer>
   );
};
