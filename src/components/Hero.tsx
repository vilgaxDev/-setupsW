import React from 'react';
import { Play, Sparkles, Bot } from 'lucide-react';
import { DEFAULT_CONTACT_INFO } from '../data/constants';

interface HeroProps {
  onOpenContact: (topic?: string) => void;
  onScrollToSimulator: () => void;
  onPlayStoryDemo: () => void;
  whatsappNumber: string;
  callNumber: string;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOpenContact,
  onScrollToSimulator, 
  onPlayStoryDemo,
  whatsappNumber,
  callNumber 
}) => {
  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanCall = callNumber.replace(/[^0-9]/g, '');

  return (
    <section id="hero" className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 border-b dark:border-teal-950/70 border-slate-200/80 transition-colors duration-200">
      {/* Background radial gradient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] dark:bg-teal-500/10 bg-emerald-500/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] dark:bg-emerald-500/10 bg-teal-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            
            {/* Clean unboxed kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold dark:text-teal-400 text-teal-800 tracking-wide uppercase">
              <span>Nuricha Commerce Automation</span>
              <span aria-hidden="true" className="dark:text-teal-600 text-slate-300">·</span>
              <span className="dark:text-teal-300 text-slate-600">Lipa Na M-Pesa WhatsApp Bot</span>
              <span aria-hidden="true" className="dark:text-teal-600 text-slate-300">·</span>
              <span className="dark:text-teal-300 text-slate-600">Nairobi & East Africa</span>
            </div>

            {/* Primary Headline with text-wrap: balance */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold dark:text-white text-slate-900 tracking-tight leading-[1.1] font-heading" style={{ textWrap: 'balance' }}>
              Ask. Find. Request. Track.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r dark:from-teal-300 dark:via-emerald-400 dark:to-teal-200 from-teal-700 via-emerald-600 to-teal-800">
                All on WhatsApp.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg dark:text-slate-300 text-slate-600 leading-relaxed max-w-2xl">
              Turn short TikTok videos into completed orders. Your customers tap your bio link or scan a QR code, 
              order what they need directly in WhatsApp, pay via Lipa Na M-Pesa Till or STK Push, and receive official tax invoices—while your merchant dashboard and Google Sheets sync in real time.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onScrollToSimulator}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-extrabold text-slate-950 bg-teal-400 hover:bg-teal-300 rounded-xl shadow-lg shadow-teal-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-slate-950 shrink-0" />
                <span>Play Story Demo</span>
              </button>

              <button
                type="button"
                onClick={onScrollToSimulator}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold dark:text-teal-300 dark:hover:text-white dark:bg-teal-950/40 dark:border-teal-800/60 dark:hover:bg-teal-900/50 text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <Bot className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0" />
                <span>Try Live WhatsApp Bot</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenContact()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold dark:text-slate-100 dark:bg-slate-900 dark:border-slate-700 dark:hover:bg-slate-800 text-slate-800 bg-white border border-slate-300 hover:border-emerald-500 rounded-xl hover:text-slate-900 transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>Get In Touch</span>
              </button>
            </div>

            {/* Unboxed Proof Metadata */}
            <div className="pt-4 border-t dark:border-slate-800/80 border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <div className="text-lg sm:text-xl font-bold dark:text-white text-slate-900 tabular-nums font-heading">0%</div>
                <div className="dark:text-slate-400 text-slate-500 mt-0.5">Form drop-off</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold dark:text-teal-400 text-emerald-700 tabular-nums font-heading">&lt; 30s</div>
                <div className="dark:text-slate-400 text-slate-500 mt-0.5">Average reply time</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold dark:text-white text-slate-900 tabular-nums font-heading">24/7</div>
                <div className="dark:text-slate-400 text-slate-500 mt-0.5">Automated replies</div>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold dark:text-emerald-400 text-teal-700 tabular-nums font-heading">1-Tap</div>
                <div className="dark:text-slate-400 text-slate-500 mt-0.5">TikTok to WhatsApp</div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Focal Carrier with Interactive Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl p-1 dark:bg-gradient-to-b dark:from-teal-500/30 dark:via-slate-800 dark:to-slate-900 bg-gradient-to-b from-emerald-200 via-slate-100 to-white shadow-2xl dark:shadow-teal-950/60 shadow-slate-300/60 border dark:border-teal-500/20 border-slate-200">
              
              {/* Media Container with Image Fallback */}
              <div className="relative rounded-xl overflow-hidden dark:bg-slate-900 bg-slate-100 aspect-[4/3]">
                <img
                  src="/src/assets/images/nuricha_hero_commerce_1790958257514.jpg"
                  alt="Nuricha modern TikTok to WhatsApp order management platform"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Contrast Scrim */}
                <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-slate-950 dark:via-slate-950/50 dark:to-transparent bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

                {/* Floating Mock Customer Chat bubble */}
                <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 p-3 rounded-xl dark:bg-slate-900/90 bg-white/95 backdrop-blur-md dark:border-teal-500/30 border-slate-200 shadow-lg space-y-1.5">
                  <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-600">
                    <span className="font-semibold dark:text-teal-300 text-emerald-700 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Incoming WhatsApp Query
                    </span>
                    <span className="tabular-nums">9:41 AM</span>
                  </div>
                  <p className="text-[11px] sm:text-xs dark:text-slate-200 text-slate-800 font-medium">
                    "Hi! I saw your video on TikTok. I need 20 office chairs in Nairobi."
                  </p>
                  <div className="p-1.5 rounded-lg dark:bg-teal-950/60 dark:border-teal-800/40 dark:text-teal-200 bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-center justify-between text-[10px] sm:text-[11px] font-medium">
                    <span>⚡ Bot: Total KES 90,000. Lipa na M-Pesa Till: 5412345. Tax Invoice sent!</span>
                  </div>
                </div>

                {/* Bottom Overlay Summary */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 rounded-xl dark:bg-slate-950/90 bg-slate-900/90 backdrop-blur-md dark:border-slate-800 border-slate-700 text-xs space-y-1 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Merchant Dashboard Sync</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[10px] border border-emerald-500/40">
                      PAID ✓ · Till 5412345
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-slate-100 font-medium text-[11px]">
                    <span>Order #1042: 20 x Mesh Chair</span>
                    <span className="text-emerald-400 font-bold">KES 90,000</span>
                  </div>
                </div>

              </div>

              {/* Fast Direct Action Bar under preview */}
              <div className="p-3 dark:bg-slate-950/90 bg-white rounded-b-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                <span className="dark:text-slate-400 text-slate-500 font-medium">Direct Line:</span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${cleanWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark:text-emerald-400 text-emerald-700 hover:underline font-bold flex items-center gap-1"
                  >
                    <span>WA: {whatsappNumber}</span>
                  </a>
                  <span className="dark:text-slate-700 text-slate-300">|</span>
                  <a
                    href={`tel:${cleanCall}`}
                    className="dark:text-teal-400 text-teal-700 hover:underline font-semibold flex items-center gap-1"
                  >
                    <span>Call: {callNumber}</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
