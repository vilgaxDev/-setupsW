import React from 'react';
import { Clock, Zap, Check, X, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';

export const ComparisonSection: React.FC = () => {
  return (
    <section id="comparison" className="py-20 dark:bg-slate-950 bg-white border-b dark:border-slate-800 border-slate-200 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-semibold dark:text-teal-400 text-emerald-700 tracking-wider uppercase">
            Convenience, Not Complicated Technology
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            Why Modern Customers Buy on WhatsApp
          </h2>
          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base leading-relaxed">
            Social shoppers on TikTok don't want to navigate multi-step websites or fill long checkout forms. They want instant answers and human reassurance.
          </p>
        </div>

        {/* Process Flow Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Without The Bot */}
          <div className="p-6 sm:p-8 rounded-2xl dark:bg-slate-900/60 bg-red-50/40 border dark:border-red-900/40 border-red-200 space-y-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b dark:border-slate-800 border-red-200/80">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-red-400">
                Traditional Sales Funnel
              </span>
              <span className="text-xs dark:text-slate-500 text-slate-600 font-medium">High customer friction</span>
            </div>

            <h3 className="text-xl font-bold dark:text-white text-slate-900 font-heading">
              Without Nuricha WhatsApp Bot
            </h3>

            {/* Sequence */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="px-3 py-1.5 rounded-lg dark:bg-slate-800 dark:text-slate-300 bg-white border border-slate-300 text-slate-700 shadow-2xs">
                TikTok Video
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="px-3 py-1.5 rounded-lg dark:bg-slate-800 dark:text-slate-300 bg-white border border-slate-300 text-slate-700 shadow-2xs">
                Slow Website
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="px-3 py-1.5 rounded-lg dark:bg-slate-800 dark:text-slate-300 bg-white border border-slate-300 text-slate-700 shadow-2xs">
                Long Web Form
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="px-3 py-1.5 rounded-lg dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/40 bg-rose-100 text-rose-800 border border-rose-300 font-semibold">
                Abandoned Cart
              </span>
            </div>

            <ul className="space-y-3 text-xs dark:text-slate-400 text-slate-600 pt-2">
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-600 dark:text-red-400 shrink-0 mt-0.5" />
                <span>Over 65% of mobile users abandon external web checkout forms.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-600 dark:text-red-400 shrink-0 mt-0.5" />
                <span>Slow replies mean buyers move on and purchase from competing TikTok stores.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-600 dark:text-red-400 shrink-0 mt-0.5" />
                <span>Zero real-time delivery estimates, photo matching, or customized bulk quotes.</span>
              </li>
            </ul>
          </div>

          {/* With The Bot */}
          <div className="p-6 sm:p-8 rounded-2xl dark:bg-teal-950/20 bg-emerald-50/50 border dark:border-teal-500/40 border-emerald-300/80 space-y-5 shadow-xl shadow-emerald-950/5 dark:shadow-teal-950/20 relative">
            <div className="flex items-center justify-between pb-3 border-b dark:border-teal-800/40 border-emerald-200">
              <span className="text-xs font-bold uppercase tracking-wider dark:text-teal-400 text-emerald-800">
                The Nuricha Experience
              </span>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                99% Order Completion
              </span>
            </div>

            <h3 className="text-xl font-bold dark:text-white text-slate-900 font-heading">
              With Nuricha WhatsApp Bot
            </h3>

            {/* Sequence */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="px-3 py-1.5 rounded-lg dark:bg-slate-900 dark:border-slate-800 dark:text-slate-200 bg-white border border-slate-300 text-slate-800 shadow-2xs">
                TikTok Video
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
              <span className="px-3 py-1.5 rounded-lg dark:bg-emerald-950 dark:border-emerald-700/60 dark:text-emerald-300 bg-emerald-100 border border-emerald-300 text-emerald-900 font-medium">
                1-Tap WhatsApp
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
              <span className="px-3 py-1.5 rounded-lg dark:bg-emerald-950 dark:border-emerald-700/60 dark:text-emerald-300 bg-emerald-100 border border-emerald-300 text-emerald-900 font-medium">
                Instant Bot Answer
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
              <span className="px-3 py-1.5 rounded-lg bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 font-bold shadow-xs">
                Closed Order
              </span>
            </div>

            <ul className="space-y-3 text-xs dark:text-slate-300 text-slate-700 pt-2">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>Natural conversational flow: customers order just like chatting with a friend.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>Instant sub-30-second replies prevent lost buyers at midnight or weekends.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>Every single order automatically logs into your dashboard & Google Sheet.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-5 rounded-xl dark:bg-slate-900 bg-slate-50 border dark:border-slate-800 border-slate-200/90 space-y-2.5 shadow-xs">
            <div className="w-9 h-9 rounded-lg dark:bg-teal-500/10 dark:border-teal-500/20 dark:text-teal-400 bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold dark:text-white text-slate-900 font-heading">Always On 24/7</h4>
            <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
              Customers get instant answers, catalogs, and quotes any time of day or night without waiting for your shop to open.
            </p>
          </div>

          <div className="p-5 rounded-xl dark:bg-slate-900 bg-slate-50 border dark:border-slate-800 border-slate-200/90 space-y-2.5 shadow-xs">
            <div className="w-9 h-9 rounded-lg dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400 bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold dark:text-white text-slate-900 font-heading">Faster Replies</h4>
            <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
              No waiting for staff to check emails or manually type repetitive price lists. Routine inquiries finish in seconds.
            </p>
          </div>

          <div className="p-5 rounded-xl dark:bg-slate-900 bg-slate-50 border dark:border-slate-800 border-slate-200/90 space-y-2.5 shadow-xs">
            <div className="w-9 h-9 rounded-lg dark:bg-sky-500/10 dark:border-sky-500/20 dark:text-sky-400 bg-sky-100 text-sky-800 flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold dark:text-white text-slate-900 font-heading">Zero Lost Inquiries</h4>
            <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
              Every single message gets captured, tagged with verified phone numbers, and forwarded to your order queue.
            </p>
          </div>

          <div className="p-5 rounded-xl dark:bg-slate-900 bg-slate-50 border dark:border-slate-800 border-slate-200/90 space-y-2.5 shadow-xs">
            <div className="w-9 h-9 rounded-lg dark:bg-teal-500/10 dark:border-teal-500/20 dark:text-teal-300 bg-teal-100 text-teal-800 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold dark:text-white text-slate-900 font-heading">Focus on Relationships</h4>
            <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
              Your sales agents stop answering repetitive "how much is this?" and instead close high-value custom deals.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
