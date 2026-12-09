import React, { useState } from 'react';
import { Smartphone, MessageCircle, LayoutDashboard, QrCode, Check, ArrowRight, Share2, Sparkles, FileSpreadsheet, Bell, Image as ImageIcon } from 'lucide-react';

export const FunnelPipeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      num: 1,
      title: 'TikTok Brings Customers In',
      subtitle: 'Viewers discover your product in short videos and tap straight into WhatsApp.',
      badge: 'Zero Friction Acquisition',
      details: [
        'Place your WhatsApp chat link directly in your TikTok profile bio.',
        'Show an on-screen QR code during product demos or display it on flyers.',
        'End videos with clear call to action: "Message us on WhatsApp to order".',
        'Optional: Run TikTok Click-to-WhatsApp promotional campaigns.',
      ],
      previewHeadline: 'Viral Video Discovery',
      previewContent: (
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 p-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
              <span className="font-semibold text-white">@nuricha.ke on TikTok</span>
              <span>12.4K likes · 318 comments</span>
            </div>
            <div className="mt-4 p-3 bg-slate-950/80 rounded-lg border border-teal-500/30 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">20 Chairs in Stock - Delivered in Nairobi</p>
                <p className="text-xs text-teal-400 mt-0.5">Link in bio opens WhatsApp in 1 tap</p>
              </div>
              <div className="p-2 bg-teal-500/20 text-teal-300 rounded-lg text-xs font-medium flex items-center gap-1">
                <QrCode className="w-4 h-4" />
                <span>Scan QR</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="w-full py-2.5 px-3 bg-emerald-600/90 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order on WhatsApp (Link in Bio)</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: 2,
      title: 'WhatsApp Does the Talking',
      subtitle: 'Smart automated assistant collects product choices, photos, and delivery address.',
      badge: 'Automated Conversation',
      details: [
        'Bot immediately greets customer: "Welcome to Nuricha! What would you like to do?"',
        'Customer can send product photos: "I want a chair like this one."',
        'Bot collects quantity and delivery area (Westlands, Kilimani, Karen, etc.).',
        'Customer receives instant order confirmation #1042 and digital invoice.',
      ],
      previewHeadline: 'Natural In-Chat Fulfillment',
      previewContent: (
        <div className="space-y-3 font-sans">
          <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 space-y-2.5 text-xs">
            {/* Customer Bubble */}
            <div className="flex justify-end">
              <div className="bg-emerald-800 text-white p-2.5 rounded-xl rounded-tr-none max-w-[85%]">
                <p>Hi! I saw your video on TikTok. I need 20 office chairs.</p>
                <span className="text-[10px] text-emerald-300 block text-right mt-1">9:41 AM ✓✓</span>
              </div>
            </div>
            {/* Bot Bubble */}
            <div className="flex justify-start">
              <div className="bg-slate-800 text-slate-200 p-2.5 rounded-xl rounded-tl-none max-w-[85%] border border-slate-700">
                <p>Welcome to Nuricha! Send a photo of what you want, or tell me your target budget.</p>
                <span className="text-[10px] text-slate-400 block text-right mt-1">9:41 AM</span>
              </div>
            </div>
            {/* Customer Photo */}
            <div className="flex justify-end">
              <div className="bg-emerald-800 text-white p-2.5 rounded-xl rounded-tr-none max-w-[85%]">
                <div className="w-36 h-20 bg-slate-950 rounded-lg flex items-center justify-center border border-emerald-700 mb-1 overflow-hidden">
                  <img
                    src="/src/assets/images/nuricha_retail_office_1790958269344.jpg"
                    alt="Customer sample chair"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p>Like this one. Deliver to Westlands, Nairobi.</p>
                <span className="text-[10px] text-emerald-300 block text-right mt-0.5">9:42 AM ✓✓</span>
              </div>
            </div>
            {/* Bot Confirmation */}
            <div className="flex justify-start">
              <div className="bg-teal-950/90 text-teal-100 p-2.5 rounded-xl rounded-tl-none max-w-[85%] border border-teal-800/60">
                <p className="font-semibold text-teal-300">Order #1042 Confirmed!</p>
                <p className="text-[11px] text-slate-300 mt-1">20 x Mesh Chair · Westlands · Arriving today by 5 PM.</p>
                <span className="text-[10px] text-teal-400 block text-right mt-1">9:44 AM</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      num: 3,
      title: 'You Receive Every Detail',
      subtitle: 'Orders automatically sync to your dashboard, Google Sheet, and dispatch team.',
      badge: 'Live Merchant Dashboard',
      details: [
        'Live order board with status tags: New, Packed, On the way, Delivered.',
        'View customer phone number, photo reference, item name, and delivery pin.',
        '1-click actions: "Mark as packed", "Open chat on WhatsApp", "Generate invoice".',
        'Instant multi-channel alerts: Google Sheet row added, email alert, and warehouse alert.',
      ],
      previewHeadline: 'Real-Time Order Command',
      previewContent: (
        <div className="space-y-3">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 text-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="font-semibold text-white">Order #1042 · Amina Otieno</span>
              <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                New (from TikTok)
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-300 text-[11px]">
              <div>
                <span className="text-slate-500 block">Phone:</span>
                <span className="font-mono text-white">+254 712 345 678</span>
              </div>
              <div>
                <span className="text-slate-500 block">Delivery:</span>
                <span>Westlands, Nairobi</span>
              </div>
              <div>
                <span className="text-slate-500 block">Items:</span>
                <span>20 x Executive Mesh Chair</span>
              </div>
              <div>
                <span className="text-slate-500 block">Total:</span>
                <span className="font-semibold text-teal-300">KES 185,000</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                Synced to Google Sheet
              </span>
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <Bell className="w-3.5 h-3.5 text-teal-400" />
                Team WhatsApp alert sent
              </span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const current = steps.find((s) => s.num === activeStep) || steps[0];

  return (
    <section id="how-it-works" className="py-20 bg-slate-900/40 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-semibold text-teal-400 tracking-wider uppercase">
            The Complete Customer Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            From a TikTok Video to a Finished Order
          </h2>
          <p className="text-base text-slate-300">
            How your customers find you, what they do in WhatsApp, and how you receive every single detail without checking multiple inboxes.
          </p>
        </div>

        {/* 3 Step Interactive Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {steps.map((step) => {
            const isActive = activeStep === step.num;
            return (
              <button
                key={step.num}
                onClick={() => setActiveStep(step.num)}
                className={`text-left p-5 rounded-2xl border transition-all text-xs cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 border-teal-500 shadow-lg shadow-teal-950/40 ring-1 ring-teal-500/50'
                    : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/50 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isActive ? 'bg-teal-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    0{step.num}
                  </div>
                  <span className={`text-[11px] font-medium ${isActive ? 'text-teal-400' : 'text-slate-500'}`}>
                    {step.badge}
                  </span>
                </div>
                <h3 className={`text-base font-bold mb-1.5 ${isActive ? 'text-white' : 'text-slate-200'}`}>
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {step.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detail Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-950 border border-teal-900/40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xl">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-teal-400">Step 0{current.num} Deep Dive</div>
              <h3 className="text-2xl font-bold text-white font-heading">{current.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{current.subtitle}</p>
            </div>

            <div className="space-y-3 pt-2">
              {current.details.map((detail, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-teal-400" />
                  </div>
                  <p className="text-sm text-slate-300">{detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-3">
              <button
                onClick={() => setActiveStep(activeStep === 3 ? 1 : activeStep + 1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-teal-400 hover:bg-teal-300 rounded-lg transition-colors cursor-pointer"
              >
                <span>{activeStep === 3 ? 'Back to Step 1' : 'Next Step in Funnel'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs text-slate-500">
                Seamless flow from video viewer to paid customer
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900/80 rounded-xl p-5 border border-slate-800 shadow-inner">
            <div className="text-xs font-medium text-slate-400 mb-3 flex items-center justify-between">
              <span>Live Visual Architecture</span>
              <span className="text-teal-400 font-semibold">{current.previewHeadline}</span>
            </div>
            {current.previewContent}
          </div>

        </div>

      </div>
    </section>
  );
};
