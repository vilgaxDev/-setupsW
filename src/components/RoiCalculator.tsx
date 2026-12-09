import React, { useState } from 'react';
import { Clock, TrendingUp, Sparkles, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

interface RoiCalculatorProps {
  onOpenContactWithVolume: (volume: string) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onOpenContactWithVolume }) => {
  // Default values set to match realistic TikTok merchant metrics
  const [monthlyViews, setMonthlyViews] = useState<number>(70000);
  const [conversionRatePercent, setConversionRatePercent] = useState<number>(2.5);
  const [avgOrderValueKes, setAvgOrderValueKes] = useState<number>(4500);

  // Computed metrics
  const monthlyInquiries = Math.round((monthlyViews * conversionRatePercent) / 100);
  // Average 4 mins spent manually per inbound WhatsApp customer inquiry
  const hoursSavedMonthly = Math.round((monthlyInquiries * 4) / 60);
  const hoursSavedWeekly = Math.round(hoursSavedMonthly / 4);
  // Industry average ~18% conversion from automated, instant WhatsApp qualification
  const recoveredSales = Math.round(monthlyInquiries * 0.18);
  const projectedRevenueKes = recoveredSales * avgOrderValueKes;

  // Preset shortcuts
  const applyPreset = (views: number, rate: number, aov: number) => {
    setMonthlyViews(views);
    setConversionRatePercent(rate);
    setAvgOrderValueKes(aov);
  };

  return (
    <section id="calculator" className="py-20 dark:bg-slate-900/40 bg-slate-50/70 border-b dark:border-slate-800 border-slate-200 transition-colors duration-200 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 dark:bg-teal-500/5 bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full dark:bg-teal-950/80 dark:border-teal-500/30 dark:text-teal-300 bg-emerald-100/90 border border-emerald-300 text-emerald-800 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>Quantifiable Business Return</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            Calculate Your Time Saved & Extra Sales
          </h2>

          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            See how much manual WhatsApp chatting time Nuricha saves your business every month, and how many extra orders you capture.
          </p>

          {/* Quick Volume Preset Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-[11px] font-semibold dark:text-slate-400 text-slate-500 uppercase tracking-wider mr-1">
              Sample Stores:
            </span>
            <button
              type="button"
              onClick={() => applyPreset(25000, 2.0, 3200)}
              className="px-3 py-1.5 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-900 bg-white text-slate-700 dark:text-slate-300 hover:border-emerald-500 text-[11px] font-medium transition-all cursor-pointer shadow-2xs"
            >
              Growing Boutique (25K views)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(70000, 2.5, 4500)}
              className="px-3 py-1.5 rounded-xl border border-emerald-500 dark:border-teal-400 dark:bg-teal-950/40 bg-emerald-50 text-emerald-900 dark:text-teal-300 text-[11px] font-bold transition-all cursor-pointer shadow-xs"
            >
              ⚡ Recommended (70K views)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(250000, 3.5, 6500)}
              className="px-3 py-1.5 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-900 bg-white text-slate-700 dark:text-slate-300 hover:border-emerald-500 text-[11px] font-medium transition-all cursor-pointer shadow-2xs"
            >
              Viral Brand (250K views)
            </button>
          </div>
        </div>

        {/* Main Calculator Card */}
        <div className="max-w-4xl mx-auto rounded-3xl dark:bg-slate-950 bg-white border dark:border-slate-800 border-slate-200/90 p-6 sm:p-10 shadow-xl dark:shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Slider 1: Monthly Video Views */}
              <div className="space-y-2 p-4 rounded-2xl dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-800/80 border-slate-200/80">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="dark:text-slate-200 text-slate-800">Monthly TikTok / Reel Views</span>
                  <span className="font-extrabold text-emerald-700 dark:text-teal-400 tabular-nums font-mono text-sm sm:text-base">
                    {monthlyViews.toLocaleString()} views
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="500000"
                  step="5000"
                  value={monthlyViews}
                  onChange={(e) => setMonthlyViews(Number(e.target.value))}
                  className="w-full h-2.5 dark:bg-slate-800 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-teal-400"
                />
                <div className="flex justify-between text-[10px] font-semibold dark:text-slate-400 text-slate-500 pt-1">
                  <span>5K</span>
                  <span>100K</span>
                  <span>250K</span>
                  <span>500K+</span>
                </div>
              </div>

              {/* Slider 2: Click to WhatsApp Rate */}
              <div className="space-y-2 p-4 rounded-2xl dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-800/80 border-slate-200/80">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="dark:text-slate-200 text-slate-800">Bio Link Click-Through Rate</span>
                  <span className="font-extrabold text-emerald-700 dark:text-teal-400 tabular-nums font-mono text-sm sm:text-base">
                    {conversionRatePercent}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  step="0.5"
                  value={conversionRatePercent}
                  onChange={(e) => setConversionRatePercent(Number(e.target.value))}
                  className="w-full h-2.5 dark:bg-slate-800 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-teal-400"
                />
                <div className="flex justify-between text-[10px] font-semibold dark:text-slate-400 text-slate-500 pt-1">
                  <span>1% (Casual)</span>
                  <span>3% (Engaged)</span>
                  <span>6% (High Viral)</span>
                </div>
              </div>

              {/* Slider 3: Average Order Value */}
              <div className="space-y-2 p-4 rounded-2xl dark:bg-slate-900/60 bg-slate-50 border dark:border-slate-800/80 border-slate-200/80">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="dark:text-slate-200 text-slate-800">Average Order Value (KES)</span>
                  <span className="font-extrabold text-slate-900 dark:text-white tabular-nums font-mono text-sm sm:text-base">
                    KES {avgOrderValueKes.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="500"
                  value={avgOrderValueKes}
                  onChange={(e) => setAvgOrderValueKes(Number(e.target.value))}
                  className="w-full h-2.5 dark:bg-slate-800 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 dark:accent-teal-400"
                />
                <div className="flex justify-between text-[10px] font-semibold dark:text-slate-400 text-slate-500 pt-1">
                  <span>KES 1,000</span>
                  <span>KES 15,000</span>
                  <span>KES 50,000</span>
                </div>
              </div>

              {/* Formula & Assumptions explanation */}
              <div className="text-[11px] dark:text-slate-400 text-slate-500 flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Calculated with 4 mins/inquiry FAQ handling and 18% closed order conversion.</span>
              </div>

            </div>

            {/* Right Summary Results Box (5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl dark:bg-gradient-to-b dark:from-slate-900 dark:to-teal-950/40 bg-gradient-to-b from-slate-50 to-emerald-50/50 border dark:border-teal-800/60 border-slate-200 space-y-6 shadow-md flex flex-col justify-between">
              
              <div className="flex items-center justify-between pb-3 border-b dark:border-slate-800 border-slate-200">
                <span className="text-xs font-bold uppercase tracking-wider dark:text-slate-400 text-slate-500">
                  Estimated Monthly Impact
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold dark:bg-teal-950 dark:text-teal-300 border dark:border-teal-700 bg-emerald-100 text-emerald-800">
                  <Zap className="w-3 h-3 text-emerald-500" />
                  <span>Nuricha Engine</span>
                </span>
              </div>

              <div className="space-y-5">
                {/* Metric 1: Monthly Inbound Inquiries */}
                <div>
                  <span className="text-xs dark:text-slate-400 text-slate-600 font-medium block">
                    Monthly Inbound Inquiries
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold dark:text-white text-slate-900 tabular-nums font-heading mt-0.5">
                    ~{monthlyInquiries.toLocaleString()} chats
                  </div>
                </div>

                {/* Metric 2: Time Saved Answering FAQs */}
                <div className="pt-3 border-t dark:border-slate-800/80 border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs dark:text-slate-400 text-slate-600 mb-0.5 font-medium">
                    <Clock className="w-4 h-4 dark:text-teal-400 text-emerald-600" />
                    <span>Time Saved Answering FAQs</span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold dark:text-teal-300 text-emerald-800 tabular-nums font-heading">
                    {hoursSavedMonthly} Hours / Month
                  </div>
                  <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-1">
                    ≈ {hoursSavedWeekly} hours every single week returned to your team
                  </p>
                </div>

                {/* Metric 3: Projected Monthly Orders Pipeline */}
                <div className="pt-3 border-t dark:border-slate-800/80 border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs dark:text-slate-400 text-slate-600 mb-0.5 font-medium">
                    <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Projected Monthly Orders Pipeline</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold dark:text-emerald-400 text-emerald-700 tabular-nums font-heading">
                    KES {projectedRevenueKes.toLocaleString()}
                  </div>
                  <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-1 leading-relaxed">
                    Based on ~{recoveredSales} completed orders captured via sub-minute WhatsApp replies
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenContactWithVolume(
                      `Volume: ${monthlyViews.toLocaleString()} views, ~${monthlyInquiries.toLocaleString()} chats/mo, ~KES ${projectedRevenueKes.toLocaleString()} projected orders`
                    )
                  }
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md active:scale-95 group"
                >
                  <span>Deploy Nuricha for This Volume</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
