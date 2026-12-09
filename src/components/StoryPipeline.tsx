import React, { useState, useEffect } from 'react';
import { 
  Play, Pause, RotateCcw, ArrowRight, MessageCircle, QrCode, 
  Sparkles, Heart, MessageSquare, Bookmark, Share2, Phone,
  Tv, MessageSquareCode, LayoutDashboard, Zap
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface StoryPipelineProps {
  onScrollToSimulator?: () => void;
  isPlayingProp?: boolean;
  onPlayingChange?: (playing: boolean) => void;
  whatsappNumber?: string;
  callNumber?: string;
}

export const StoryPipeline: React.FC<StoryPipelineProps> = ({ 
  onScrollToSimulator,
  isPlayingProp,
  onPlayingChange,
  whatsappNumber = '0722830744',
  callNumber = '+254 705 790 881'
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [mobileDeviceTab, setMobileDeviceTab] = useState<'tiktok' | 'whatsapp' | 'dashboard'>('tiktok');
  const [popNotification, setPopNotification] = useState<string | null>(null);
  const { isDark } = useTheme();

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanCall = callNumber.replace(/[^0-9]/g, '');

  // Sync external play prop when triggered from Hero
  useEffect(() => {
    if (isPlayingProp !== undefined) {
      setIsPlaying(isPlayingProp);
      if (isPlayingProp && activeStep >= 3) {
        setActiveStep(1);
      }
    }
  }, [isPlayingProp]);

  // Synchronize mobile device tab with current active step
  useEffect(() => {
    if (activeStep === 1) {
      setMobileDeviceTab('tiktok');
      triggerPop('💥 Step 1/3: TikTok Discovery — Customer discovers 20 chairs on TikTok with M-Pesa Till 5412345 badge & taps WhatsApp');
    } else if (activeStep === 2) {
      setMobileDeviceTab('whatsapp');
      triggerPop('💬 Step 2/3: WhatsApp Commerce — Customer sends chair photo on WhatsApp & pays KES 90,000 via M-Pesa Till 5412345');
    } else if (activeStep === 3) {
      setMobileDeviceTab('dashboard');
      triggerPop('📦 Step 3/3: Dashboard & Sheet Sync — Order #1042 verified with M-Pesa Till payment lands in Merchant Dashboard & Google Sheet');
    }
  }, [activeStep]);

  const triggerPop = (msg: string) => {
    setPopNotification(msg);
  };

  // Playback timer: cycles step 1 -> step 2 -> step 3 smoothly with zero jumping
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setTimeout(() => {
        setActiveStep((prev) => {
          if (prev >= 3) {
            setIsPlaying(false);
            onPlayingChange?.(false);
            return 3;
          }
          return prev + 1;
        });
      }, 4200);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, activeStep, onPlayingChange]);

  const handleSelectStep = (num: number) => {
    setIsPlaying(false);
    onPlayingChange?.(false);
    setActiveStep(num);
  };

  const handleTogglePlay = () => {
    const nextState = activeStep >= 3 && !isPlaying ? true : !isPlaying;
    if (activeStep >= 3 && !isPlaying) {
      setActiveStep(1);
    }
    setIsPlaying(nextState);
    onPlayingChange?.(nextState);
  };

  return (
    <section id="how-it-works" className="py-16 sm:py-24 dark:bg-slate-950 bg-slate-50/70 border-b dark:border-slate-800 border-slate-200 relative overflow-hidden transition-colors duration-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 dark:bg-teal-500/10 bg-emerald-500/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 dark:bg-emerald-500/10 bg-teal-500/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-teal-950/80 dark:border-teal-500/30 dark:text-teal-300 bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Interactive Story · Step-by-Step Popups</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            From a TikTok Video to a Finished Order
          </h2>

          <p className="dark:text-slate-300 text-slate-600 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            Hit <strong>Play Story</strong> to watch the entire process unfold: the 1st image pops up with the TikTok chair video & M-Pesa Till badge, the 2nd image pops up with WhatsApp chat, customer photo & Lipa Na M-Pesa Till payment, and the 3rd image pops up with the verified order in your merchant dashboard.
          </p>
        </div>

        {/* Story Playback Controller Bar */}
        <div className="max-w-4xl mx-auto mb-6 p-3 sm:p-4 rounded-2xl dark:bg-slate-900/90 bg-white/95 dark:border-teal-800/60 border border-slate-200/90 backdrop-blur-md shadow-xl space-y-3">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Play Button & Reset */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="px-4 py-2.5 rounded-xl bg-teal-400 hover:bg-teal-300 text-slate-950 font-extrabold text-xs flex items-center gap-2 cursor-pointer transition-colors active:scale-95 shadow-md shadow-teal-500/20"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-slate-950" />
                    <span>Pause Story</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-slate-950" />
                    <span>{activeStep >= 3 ? 'Replay Story Demo' : 'Play Story Demo'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  onPlayingChange?.(false);
                  setActiveStep(1);
                }}
                title="Reset to 1st image"
                className="p-2.5 rounded-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 dark:hover:text-white bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <span className="text-xs dark:text-slate-300 text-slate-600 font-medium">
                Step <span className="dark:text-teal-400 text-emerald-700 font-extrabold tabular-nums text-sm">{activeStep}</span> of 3
              </span>
            </div>

            {/* Quick Step Buttons (Pop 1, Pop 2, Pop 3) */}
            <div className="flex items-center gap-1.5 w-full sm:w-auto justify-center sm:justify-end overflow-x-auto pb-1 sm:pb-0">
              <button
                type="button"
                onClick={() => handleSelectStep(1)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeStep === 1
                    ? 'bg-teal-400 text-slate-950 shadow-md ring-2 ring-teal-500/80 font-extrabold'
                    : 'dark:bg-slate-800 dark:text-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>1. Pop TikTok</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectStep(2)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeStep === 2
                    ? 'bg-teal-400 text-slate-950 shadow-md ring-2 ring-teal-500/80 font-extrabold'
                    : 'dark:bg-slate-800 dark:text-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>2. Pop WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectStep(3)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeStep === 3
                    ? 'bg-teal-400 text-slate-950 shadow-md ring-2 ring-teal-500/80 font-extrabold'
                    : 'dark:bg-slate-800 dark:text-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>3. Pop Dashboard</span>
              </button>
            </div>
          </div>

          {/* Active Pop Callout Notification - Stand still, zero jumping */}
          <div className="min-h-[44px] flex items-center">
            {popNotification && (
              <div className="w-full p-2.5 rounded-xl dark:bg-teal-950/80 dark:border-teal-500/40 bg-emerald-50 border border-emerald-200 dark:text-teal-200 text-emerald-900 text-xs flex items-center gap-2 transition-opacity duration-200 shadow-xs">
                <Zap className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-semibold leading-tight">{popNotification}</span>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Device Tab Switcher (< lg screens) */}
        <div className="lg:hidden flex items-center justify-between p-1 dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 rounded-xl mb-6 text-xs shadow-xs">
          <button
            type="button"
            onClick={() => {
              setActiveStep(1);
              setMobileDeviceTab('tiktok');
            }}
            className={`flex-1 py-2 px-1 text-center font-bold rounded-lg transition-colors flex items-center justify-center gap-1 ${
              mobileDeviceTab === 'tiktok'
                ? 'bg-teal-400 text-slate-950 shadow-sm'
                : 'dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span className="truncate">1. TikTok</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveStep(2);
              setMobileDeviceTab('whatsapp');
            }}
            className={`flex-1 py-2 px-1 text-center font-bold rounded-lg transition-colors flex items-center justify-center gap-1 ${
              mobileDeviceTab === 'whatsapp'
                ? 'bg-teal-400 text-slate-950 shadow-sm'
                : 'dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            <MessageSquareCode className="w-3.5 h-3.5" />
            <span className="truncate">2. WhatsApp & Pic</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveStep(3);
              setMobileDeviceTab('dashboard');
            }}
            className={`flex-1 py-2 px-1 text-center font-bold rounded-lg transition-colors flex items-center justify-center gap-1 ${
              mobileDeviceTab === 'dashboard'
                ? 'bg-teal-400 text-slate-950 shadow-sm'
                : 'dark:text-slate-400 text-slate-600 hover:dark:text-white hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span className="truncate">3. Dashboard</span>
          </button>
        </div>

        {/* ============================================================== */}
        {/* THE 3-PANEL PANORAMIC INFOGRAPHIC - STAND STILL, NO JUMPING    */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* ============================================================== */}
          {/* PANEL 1: 1ST IMAGE (TIKTOK DISCOVERY)                          */}
          {/* ============================================================== */}
          <div className={`lg:col-span-4 rounded-3xl p-4 sm:p-5 border transition-all duration-300 flex flex-col justify-between transform-none ${
            mobileDeviceTab !== 'tiktok' ? 'hidden lg:flex' : 'flex'
          } ${
            activeStep === 1
              ? 'dark:bg-slate-900 bg-white dark:border-teal-400 border-teal-500 shadow-xl dark:shadow-teal-500/20 ring-2 dark:ring-teal-400/50 ring-teal-400/30'
              : 'dark:bg-slate-900/60 bg-white/70 dark:border-slate-800 border-slate-200/90 opacity-90'
          }`}>
            {/* Step Header Badge */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full font-black text-xs flex items-center justify-center shadow transition-colors ${
                  activeStep === 1 ? 'bg-teal-400 text-slate-950 ring-2 ring-teal-500/50' : 'dark:bg-slate-800 bg-slate-200 dark:text-slate-300 text-slate-700'
                }`}>
                  1
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold dark:text-white text-slate-900 font-heading">
                    1st: TikTok Video Discovery
                  </h3>
                  <div className="text-[10px] dark:text-teal-400 text-emerald-700">Viral content captures interest</div>
                </div>
              </div>
              {activeStep === 1 && (
                <span className="px-2 py-0.5 rounded bg-teal-400 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow">
                  STEP 1 ACTIVE
                </span>
              )}
            </div>

            {/* Mobile Device Frame for TikTok */}
            <div className="rounded-[2.2rem] bg-[#000000] border-4 dark:border-slate-800 border-slate-700 p-3 shadow-2xl relative flex flex-col h-[520px] justify-between text-white overflow-hidden">
              
              {/* Phone Status bar */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 px-3 pt-1">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-3.5 h-2 border border-slate-500 rounded-sm" />
                </div>
              </div>

              {/* TikTok Top Nav */}
              <div className="flex items-center justify-center gap-4 text-xs font-semibold pt-1">
                <span className="text-slate-400">Following</span>
                <span className="text-white border-b-2 border-white pb-0.5">For You</span>
              </div>

              {/* Video Mockup Body */}
              <div className="flex-1 flex flex-col justify-between py-2 relative">
                
                {/* 20 Chairs in Stock Banner */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="inline-block px-3 py-1 bg-slate-900/90 border border-teal-500/50 rounded-md text-xs font-extrabold text-white shadow">
                      20 chairs in stock · KES 4,500
                    </span>
                    <span className="block px-2.5 py-0.5 bg-emerald-950/90 border border-emerald-500/50 rounded text-[9px] text-emerald-300 font-bold">
                      💳 Lipa Na M-Pesa Till: 5412345
                    </span>
                    <span className="block px-2.5 py-0.5 bg-slate-900/80 rounded text-[10px] text-teal-300">
                      Delivered in Nairobi
                    </span>
                  </div>

                  {/* QR Code Scan To Chat */}
                  <div className="p-2 bg-white rounded-xl shadow-lg flex flex-col items-center">
                    <div className="w-14 h-14 bg-slate-900 rounded flex items-center justify-center text-teal-400">
                      <QrCode className="w-12 h-12 text-white" />
                    </div>
                    <span className="text-[8px] text-slate-900 font-bold mt-1">Scan to chat</span>
                  </div>
                </div>

                {/* Chair Graphic Display */}
                <div className="py-2 flex items-center justify-center">
                  <div className={`relative w-44 h-44 rounded-2xl bg-amber-50/10 border border-amber-500/30 p-2 flex flex-col items-center justify-center shadow-inner transition-transform duration-500 ${
                    activeStep === 1 ? 'scale-110 shadow-teal-500/20' : ''
                  }`}>
                    <svg viewBox="0 0 200 200" className="w-36 h-36 drop-shadow-md">
                      <rect x="65" y="30" width="70" height="60" rx="10" fill="#0284c7" />
                      <line x1="75" y1="45" x2="125" y2="45" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                      <line x1="75" y1="60" x2="125" y2="60" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                      <line x1="75" y1="75" x2="125" y2="75" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                      <rect x="55" y="95" width="90" height="18" rx="7" fill="#0369a1" />
                      <rect x="94" y="113" width="12" height="30" fill="#334155" />
                      <path d="M100 143 L60 160 M100 143 L140 160 M100 143 L100 165" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
                      <circle cx="58" cy="162" r="5" fill="#0f172a" />
                      <circle cx="142" cy="162" r="5" fill="#0f172a" />
                      <circle cx="100" cy="167" r="5" fill="#0f172a" />
                    </svg>

                    <span className="absolute bottom-2 px-2 py-0.5 rounded bg-slate-950/90 text-[9px] font-bold text-teal-300">
                      Mesh Ergonomic Chair
                    </span>
                  </div>
                </div>

                {/* Right Action Icons */}
                <div className="absolute right-0 bottom-16 flex flex-col items-center gap-3 text-white">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-[10px] font-bold">
                      N
                    </div>
                    <div className="w-3.5 h-3.5 rounded-full bg-red-500 text-white flex items-center justify-center absolute -bottom-1 left-1/2 -translate-x-1/2 text-[9px]">
                      +
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-[10px]">
                    <Heart className="w-5 h-5 fill-white text-white" />
                    <span className="font-semibold">12.4K</span>
                  </div>
                  <div className="flex flex-col items-center text-[10px]">
                    <MessageSquare className="w-5 h-5 fill-white text-white" />
                    <span className="font-semibold">318</span>
                  </div>
                  <div className="flex flex-col items-center text-[10px]">
                    <Bookmark className="w-5 h-5 fill-white text-white" />
                    <span className="font-semibold">1,024</span>
                  </div>
                  <div className="flex flex-col items-center text-[10px]">
                    <Share2 className="w-5 h-5 text-white" />
                    <span className="font-semibold">96</span>
                  </div>
                </div>

                {/* Account info & WhatsApp button */}
                <div className="space-y-2 pr-10">
                  <a
                    href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                      'Hi! I saw your video on TikTok. I need 20 office chairs.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setActiveStep(2);
                      setMobileDeviceTab('whatsapp');
                    }}
                    className={`w-full py-2.5 px-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
                      activeStep === 1 ? 'ring-4 ring-white animate-pulse' : ''
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>Order on WhatsApp ({whatsappNumber})</span>
                  </a>

                  <div className="text-[11px] leading-tight text-slate-200">
                    <span className="font-bold text-white block">@nuricha.ke</span>
                    <p className="text-[10px] text-slate-300">
                      Office chairs in stock in Nairobi. Message us on WhatsApp to order. Link in bio.
                    </p>
                  </div>
                </div>

              </div>

              {/* TikTok Bottom Bar */}
              <div className="border-t border-slate-900 pt-2 flex items-center justify-around text-[9px] text-slate-400">
                <span className="text-white font-semibold">Home</span>
                <span>Friends</span>
                <span className="w-6 h-4 bg-white text-black rounded font-bold flex items-center justify-center">+</span>
                <span>Inbox</span>
                <span>Profile</span>
              </div>

            </div>

            <p className="text-xs dark:text-slate-400 text-slate-600 text-center mt-3">
              Short videos with a link, QR code or number send viewers straight to WhatsApp.
            </p>
          </div>

          {/* ============================================================== */}
          {/* PANEL 2: 2ND IMAGE POPS UP (WHATSAPP & CHAIR PHOTO)            */}
          {/* ============================================================== */}
          <div className={`lg:col-span-4 rounded-3xl p-4 sm:p-5 border transition-all duration-500 flex flex-col justify-between ${
            mobileDeviceTab !== 'whatsapp' ? 'hidden lg:flex' : 'flex'
          } ${
            activeStep === 2
              ? 'dark:bg-slate-900 bg-white dark:border-teal-400 border-teal-500 shadow-2xl dark:shadow-teal-500/30 shadow-teal-500/15 ring-4 dark:ring-teal-400/60 ring-teal-400/40 scale-[1.03] z-20 -translate-y-1'
              : 'dark:bg-slate-900/60 bg-white/70 dark:border-slate-800 border-slate-200/90 opacity-90 lg:opacity-80'
          }`}>
            {/* Step Header Badge */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full font-black text-xs flex items-center justify-center shadow ${
                  activeStep === 2 ? 'bg-teal-400 text-slate-950 ring-2 ring-white animate-bounce' : 'dark:bg-slate-800 bg-slate-200 dark:text-slate-300 text-slate-700'
                }`}>
                  2
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold dark:text-white text-slate-900 font-heading">
                    2nd: WhatsApp Chat & Photo
                  </h3>
                  <div className="text-[10px] dark:text-teal-400 text-emerald-700">Customer sends chair picture</div>
                </div>
              </div>
              {activeStep === 2 && (
                <span className="px-2 py-0.5 rounded bg-teal-400 text-slate-950 text-[10px] font-black uppercase tracking-wider animate-pulse shadow">
                  💥 POPPED UP!
                </span>
              )}
            </div>

            {/* Mobile Device Frame for WhatsApp (Dual mode: authentic WhatsApp Dark vs Light) */}
            <div className={`rounded-[2.2rem] border-4 flex flex-col h-[520px] overflow-hidden shadow-2xl transition-colors ${
              isDark 
                ? 'bg-[#0b141a] border-slate-800 text-white' 
                : 'bg-[#efeae2] border-slate-300 text-slate-900'
            }`}>
              
              {/* WhatsApp Header Bar */}
              <div className={`px-3 py-2.5 flex items-center justify-between text-xs shrink-0 ${
                isDark 
                  ? 'bg-[#1f2c34] border-b border-slate-800 text-white' 
                  : 'bg-[#008069] text-white shadow-xs'
              }`}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-white text-[#008069] font-black text-xs flex items-center justify-center shadow-xs">
                    N
                  </div>
                  <div>
                    <div className="font-bold text-white text-[12px] leading-tight">Nuricha</div>
                    <div className="text-[10px] text-teal-200">{whatsappNumber} · online</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] text-teal-200">Bot Active</span>
                </div>
              </div>

              {/* Chat Canvas with The Real Story Messages */}
              <div className="flex-1 p-3 overflow-y-auto space-y-2.5 text-xs">
                
                <div className="text-center">
                  <span className={`px-2 py-0.5 rounded text-[9px] ${
                    isDark ? 'bg-[#182229] text-slate-400' : 'bg-white/80 text-slate-600 shadow-xs'
                  }`}>
                    TODAY
                  </span>
                </div>

                {/* Msg 1: User says saw TikTok video */}
                <div className="flex justify-end">
                  <div className={`p-2.5 rounded-xl rounded-tr-none max-w-[85%] text-[11px] shadow ${
                    isDark ? 'bg-[#005c4b] text-white' : 'bg-[#d9fdd3] text-slate-900'
                  }`}>
                    <p>Hi! I saw your video on TikTok. I need 20 office chairs.</p>
                    <span className={`text-[9px] block text-right mt-0.5 ${isDark ? 'text-teal-300' : 'text-slate-500'}`}>
                      9:41 AM ✓✓
                    </span>
                  </div>
                </div>

                {/* Msg 2: Bot welcomes and asks for photo */}
                <div className="flex justify-start">
                  <div className={`p-2.5 rounded-xl rounded-tl-none max-w-[85%] text-[11px] shadow border ${
                    isDark 
                      ? 'bg-[#202c33] text-slate-200 border-slate-700/60' 
                      : 'bg-white text-slate-900 border-slate-200'
                  }`}>
                    <p>Welcome to Nuricha! Send a photo of what you want, or tell me what you need.</p>
                    <span className="text-[9px] text-slate-400 block text-right mt-0.5">9:41 AM</span>
                  </div>
                </div>

                {/* Msg 3: User sends Chair Photo (POPPING IMAGE WITH BOUNCE) */}
                <div className={`transition-all duration-500 ${
                  activeStep === 2 
                    ? 'ring-2 ring-emerald-500 scale-[1.02] shadow-lg rounded-xl' 
                    : ''
                }`}>
                  <div className="flex justify-end">
                    <div className={`p-2.5 rounded-xl rounded-tr-none max-w-[85%] text-[11px] shadow ${
                      isDark ? 'bg-[#005c4b] text-white' : 'bg-[#d9fdd3] text-slate-900'
                    }`}>
                      
                      {/* Image Thumbnail inside Chat with POP badge */}
                      <div className="w-40 h-24 rounded-lg overflow-hidden border-2 border-emerald-500 mb-1.5 flex items-center justify-center relative shadow-md bg-slate-900">
                        <img
                          src="/src/assets/images/nuricha_retail_office_1790958269344.jpg"
                          alt="Customer chair reference photo"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-1 left-1 text-[8px] bg-emerald-950/90 text-emerald-300 px-1.5 py-0.5 rounded font-bold border border-emerald-500">
                          📸 Photo Attached
                        </span>
                      </div>

                      <p className="font-bold">Like this one</p>
                      <span className={`text-[9px] block text-right mt-0.5 ${isDark ? 'text-teal-300' : 'text-slate-500'}`}>
                        9:42 AM ✓✓
                      </span>
                    </div>
                  </div>
                </div>

                {/* Msg 4: Bot sends Order Form Button */}
                <div className="flex justify-start">
                  <div className={`p-2.5 rounded-xl rounded-tl-none max-w-[85%] text-[11px] border space-y-2 shadow ${
                    isDark 
                      ? 'bg-[#202c33] text-slate-200 border-slate-700/60' 
                      : 'bg-white text-slate-900 border-slate-200'
                  }`}>
                    <p>Thanks! Please fill in your order details.</p>
                    <button
                      onClick={() => {
                        setActiveStep(3);
                        if (onScrollToSimulator) onScrollToSimulator();
                      }}
                      className="w-full py-1.5 px-3 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-center font-bold text-[10px] transition-colors cursor-pointer shadow-xs"
                    >
                      Open order form
                    </button>
                    <span className="text-[9px] text-slate-400 block text-right">9:42 AM</span>
                  </div>
                </div>

                {/* Msg 5: User submits Order details */}
                <div className="flex justify-end">
                  <div className={`p-2.5 rounded-xl rounded-tr-none max-w-[85%] text-[11px] shadow ${
                    isDark ? 'bg-[#005c4b] text-white' : 'bg-[#d9fdd3] text-slate-900'
                  }`}>
                    <div className="text-[10px] font-bold text-emerald-700 dark:text-teal-200">Order details</div>
                    <div>Amina Otieno</div>
                    <div>20 x Mesh Chair, Westlands</div>
                    <div>Fri, 2 Oct</div>
                    <span className={`text-[9px] block text-right mt-0.5 ${isDark ? 'text-teal-300' : 'text-slate-500'}`}>
                      9:44 AM ✓✓
                    </span>
                  </div>
                </div>

                {/* Msg 6: Bot sends Lipa Na M-Pesa Till Payment Prompt */}
                <div className="flex justify-start">
                  <div className={`p-2.5 rounded-xl rounded-tl-none max-w-[85%] text-[11px] border shadow space-y-1.5 ${
                    isDark 
                      ? 'bg-[#1b332c] text-teal-100 border-teal-700/70' 
                      : 'bg-emerald-50 text-emerald-950 border-emerald-200'
                  }`}>
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-teal-300">
                      <span>💳 Lipa Na M-Pesa Buy Goods Till</span>
                    </div>
                    <div className="text-[10px] space-y-1 dark:text-slate-200 text-slate-800">
                      <div>Total: <strong>KES 90,000</strong> (20 chairs @ KES 4,500)</div>
                      <div className="p-1.5 rounded-lg bg-emerald-950/70 text-emerald-300 font-mono text-[10px] border border-emerald-500/40">
                        Till: <strong>5412345</strong> (Nuricha Furniture)
                      </div>
                      <div className="text-[9px] text-slate-400">
                        Pay via Till or reply 'STK' for instant prompt to +254 712 345 678.
                      </div>
                    </div>
                    <span className="text-[9px] text-emerald-600 dark:text-teal-400 block text-right">9:44 AM</span>
                  </div>
                </div>

                {/* Msg 7: Customer confirms M-Pesa Till Payment */}
                <div className="flex justify-end">
                  <div className={`p-2.5 rounded-xl rounded-tr-none max-w-[85%] text-[11px] shadow border ${
                    isDark ? 'bg-[#005c4b] text-white border-emerald-500/60' : 'bg-[#d9fdd3] text-slate-900 border-emerald-400'
                  }`}>
                    <div className="flex items-center gap-1 font-bold text-emerald-300 text-[10px]">
                      <span>✓ M-Pesa Till Paid</span>
                    </div>
                    <p className="font-mono text-[10px] mt-0.5">
                      QK87JH29LM Confirmed. KES 90,000 paid to Till 5412345 NURICHA FURNITURE on 2/10/26.
                    </p>
                    <span className={`text-[9px] block text-right mt-0.5 ${isDark ? 'text-teal-300' : 'text-slate-500'}`}>
                      9:45 AM ✓✓
                    </span>
                  </div>
                </div>

                {/* Msg 8: Bot sends Official PDF Tax Invoice Document Card */}
                <div className="flex justify-start">
                  <div className={`p-2.5 rounded-xl rounded-tl-none max-w-[90%] text-[11px] border shadow-lg space-y-2 ${
                    isDark 
                      ? 'bg-[#1e2a30] text-slate-100 border-teal-500/50' 
                      : 'bg-white text-slate-900 border-emerald-300'
                  }`}>
                    {/* PDF Document File Header */}
                    <div className="p-2 rounded-lg dark:bg-[#111b21] bg-slate-100 border dark:border-slate-800 border-slate-200 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0 shadow-xs">
                          PDF
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-[11px] block truncate text-slate-900 dark:text-white">
                            INVOICE-1042-NURICHA.pdf
                          </span>
                          <span className="text-[9px] text-slate-500 dark:text-slate-400 block">
                            1 page · 48 KB · Official Tax Invoice
                          </span>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 rounded-md bg-emerald-500 text-slate-950 font-extrabold text-[8px] uppercase tracking-wider shrink-0 shadow-xs">
                        PAID ✓
                      </span>
                    </div>

                    {/* Invoice Body Preview Card */}
                    <div className="p-2 rounded-lg dark:bg-[#111b21]/70 bg-emerald-50/70 border dark:border-slate-800 border-emerald-200 text-[10px] space-y-1">
                      <div className="flex justify-between items-center font-bold pb-1 border-b dark:border-slate-800 border-emerald-200">
                        <span className="text-emerald-700 dark:text-teal-300">Invoice #INV-1042</span>
                        <span className="text-emerald-600 dark:text-emerald-400 text-xs">KES 90,000.00</span>
                      </div>
                      <div className="text-slate-600 dark:text-slate-300 flex justify-between pt-0.5">
                        <span>Billed to: Amina Otieno</span>
                        <span>Westlands, Nairobi</span>
                      </div>
                      <div className="text-slate-600 dark:text-slate-300 flex justify-between">
                        <span>Items: 20 x Mesh Executive Chair</span>
                        <span className="font-medium">KES 4,500/unit</span>
                      </div>
                      <div className="text-[9px] font-mono text-teal-700 dark:text-teal-300 flex justify-between pt-1 border-t dark:border-slate-800 border-emerald-200">
                        <span>Paid via M-Pesa Till: 5412345</span>
                        <span>Ref: QK87JH29LM</span>
                      </div>
                    </div>

                    {/* Invoice Action Bar */}
                    <div className="pt-0.5 flex items-center justify-between text-[9px]">
                      <span className="text-emerald-600 dark:text-teal-400 font-semibold flex items-center gap-1">
                        ✓ Synced with Google Sheets & Dashboard
                      </span>
                      <span className="text-slate-400">9:45 AM</span>
                    </div>
                  </div>
                </div>

                {/* Msg 9: Bot confirms Dispatch & Delivery */}
                <div className="flex justify-start">
                  <div className={`p-2.5 rounded-xl rounded-tl-none max-w-[85%] text-[11px] border shadow ${
                    isDark 
                      ? 'bg-[#1b332c] text-teal-100 border-teal-700/70' 
                      : 'bg-emerald-50 text-emerald-950 border-emerald-200'
                  }`}>
                    <p className="font-bold text-emerald-700 dark:text-teal-300">✅ Order #1042 Packed & Dispatched 🚚</p>
                    <p className="text-[10px] dark:text-slate-300 text-slate-600 mt-0.5">
                      Your rider Dennis has packed the 20 chairs. Delivery arriving in Westlands by 5:00 PM today.
                    </p>
                    <span className="text-[9px] text-emerald-600 dark:text-teal-400 block text-right mt-0.5">9:45 AM</span>
                  </div>
                </div>

              </div>

              {/* Chat Input Bar */}
              <div className={`p-2 flex items-center gap-2 border-t text-xs ${
                isDark 
                  ? 'bg-[#202c33] border-slate-800' 
                  : 'bg-[#f0f2f5] border-slate-200'
              }`}>
                <div className={`flex-1 px-3 py-1.5 rounded-full text-[11px] ${
                  isDark ? 'bg-[#2a3942] text-slate-400' : 'bg-white text-slate-500 border border-slate-200'
                }`}>
                  Type a message
                </div>
                <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold">
                  ✓
                </div>
              </div>

            </div>

            <p className="text-xs dark:text-slate-400 text-slate-600 text-center mt-3">
              The message, photo and form answers are all collected in one chat.
            </p>
          </div>

          {/* ============================================================== */}
          {/* PANEL 3: 3RD IMAGE POPS UP (MERCHANT DASHBOARD)                */}
          {/* ============================================================== */}
          <div className={`lg:col-span-4 rounded-3xl p-4 sm:p-5 border transition-all duration-500 flex flex-col justify-between ${
            mobileDeviceTab !== 'dashboard' ? 'hidden lg:flex' : 'flex'
          } ${
            activeStep === 3
              ? 'dark:bg-slate-900 bg-white dark:border-teal-400 border-teal-500 shadow-2xl dark:shadow-teal-500/30 shadow-teal-500/15 ring-4 dark:ring-teal-400/60 ring-teal-400/40 scale-[1.03] z-20 -translate-y-1'
              : 'dark:bg-slate-900/60 bg-white/70 dark:border-slate-800 border-slate-200/90 opacity-90 lg:opacity-80'
          }`}>
            {/* Step Header Badge */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full font-black text-xs flex items-center justify-center shadow ${
                  activeStep === 3 ? 'bg-teal-400 text-slate-950 ring-2 ring-white animate-bounce' : 'dark:bg-slate-800 bg-slate-200 dark:text-slate-300 text-slate-700'
                }`}>
                  3
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold dark:text-white text-slate-900 font-heading">
                    3rd: Merchant Dashboard Receives It
                  </h3>
                  <div className="text-[10px] dark:text-teal-400 text-emerald-700">Photo & invoice saved instantly</div>
                </div>
              </div>
              {activeStep === 3 && (
                <span className="px-2 py-0.5 rounded bg-emerald-400 text-slate-950 text-[10px] font-black uppercase tracking-wider animate-pulse shadow">
                  💥 POPPED UP!
                </span>
              )}
            </div>

            {/* Browser Frame for Dashboard */}
            <div className="rounded-[1.5rem] dark:bg-slate-950 bg-slate-50 border-4 dark:border-slate-800 border-slate-200 flex flex-col h-[520px] dark:text-white text-slate-900 overflow-hidden shadow-2xl">
              
              {/* Browser Header Bar */}
              <div className="dark:bg-slate-900 bg-white px-3 py-2 border-b dark:border-slate-800 border-slate-200 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="font-mono text-[10px] dark:text-slate-400 text-slate-600 ml-1.5 dark:bg-slate-950 bg-slate-100 px-2 py-0.5 rounded border dark:border-slate-800 border-slate-300 truncate max-w-[130px]">
                    nuricha.co.ke/orders
                  </span>
                </div>
                <div className="px-2 py-0.5 bg-emerald-700 text-white rounded text-[10px] font-semibold shadow-xs">
                  Export to Sheet
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs">
                
                {/* Orders Heading & Mini Stats */}
                <div className="flex items-center justify-between pb-1 border-b dark:border-slate-800 border-slate-200">
                  <span className="font-bold text-sm dark:text-white text-slate-900">Orders</span>
                  <span className="text-[10px] dark:text-teal-400 text-emerald-700 font-medium">Real-time sync</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                  <div className="p-2 rounded-lg dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-xs">
                    <span className="dark:text-slate-400 text-slate-500 block text-[9px]">New today</span>
                    <span className="text-base font-bold dark:text-white text-slate-900 block">12</span>
                    <span className="text-[8px] dark:text-teal-400 text-emerald-700">9 from TikTok</span>
                  </div>
                  <div className="p-2 rounded-lg dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-xs">
                    <span className="dark:text-slate-400 text-slate-500 block text-[9px]">In progress</span>
                    <span className="text-base font-bold text-amber-500 block">5</span>
                    <span className="text-[8px] text-slate-500">Packed/on way</span>
                  </div>
                  <div className="p-2 rounded-lg dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-xs">
                    <span className="dark:text-slate-400 text-slate-500 block text-[9px]">Delivered</span>
                    <span className="text-base font-bold text-emerald-600 block">27</span>
                    <span className="text-[8px] text-slate-500">This week</span>
                  </div>
                </div>

                {/* Orders Mini Table (Highlighting #1042) */}
                <div className="overflow-x-auto text-[10px]">
                  <div className="dark:bg-emerald-950/60 bg-emerald-50 border border-emerald-400/60 rounded-lg p-2 dark:text-white text-slate-900 flex items-center justify-between shadow-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold dark:text-teal-300 text-emerald-800">#1042</span>
                      <span className="font-semibold">Amina Otieno</span>
                      <span className="dark:text-slate-400 text-slate-600">· 20 x Mesh Chair</span>
                    </div>
                    <span className="px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-bold text-[9px]">
                      New (TikTok)
                    </span>
                  </div>
                </div>

                {/* Order Detail Inspector Card */}
                <div className={`rounded-xl p-3 border space-y-2 text-[11px] transition-all duration-500 ${
                  activeStep === 3 
                    ? 'ring-2 ring-emerald-500 shadow-lg scale-[1.01]' 
                    : ''
                } ${
                  isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold dark:text-white text-slate-900 text-xs">Order #1042</span>
                    <span className="text-[9px] dark:bg-emerald-950 bg-emerald-100 text-emerald-800 dark:text-emerald-300 border border-emerald-300 px-1.5 py-0.5 rounded font-semibold">
                      New
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-2 items-center">
                    {/* Customer Photo Box */}
                    <div className="col-span-5 rounded-lg overflow-hidden border-2 border-emerald-400 bg-slate-950 h-22 relative shadow">
                      <img
                        src="/src/assets/images/nuricha_retail_office_1790958269344.jpg"
                        alt="Photo sent by the customer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-0.5 left-0.5 right-0.5 text-[7px] bg-slate-950/90 text-center py-0.5 text-emerald-300 font-bold rounded-sm">
                        Customer photo attached
                      </span>
                    </div>

                    <div className="col-span-7 space-y-1 text-[10px]">
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">Customer:</span>{' '}
                        <span className="font-bold dark:text-white text-slate-900">Amina Otieno</span>
                      </div>
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">Phone:</span>{' '}
                        <span className="font-mono dark:text-teal-300 text-emerald-700 font-bold">+254 712 345 678</span>
                      </div>
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">Order:</span>{' '}
                        <span className="font-semibold dark:text-slate-200 text-slate-800">20 x Mesh Chair</span>
                      </div>
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">Deliver to:</span>{' '}
                        <span className="dark:text-slate-200 text-slate-800">Westlands, Fri 2 Oct</span>
                      </div>
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">Source:</span>{' '}
                        <span className="dark:text-teal-400 text-emerald-700 font-semibold">TikTok video</span>
                      </div>
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">Payment:</span>{' '}
                        <span className="text-emerald-500 font-bold">✅ Paid via M-Pesa Till 5412345</span>
                      </div>
                      <div>
                        <span className="dark:text-slate-400 text-slate-500">M-Pesa Ref:</span>{' '}
                        <span className="font-mono text-teal-400 font-semibold">QK87JH29LM (KES 90,000)</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions inside dashboard */}
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    <button className="py-1 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-semibold text-center cursor-pointer shadow-xs">
                      Mark as packed
                    </button>
                    <button className="py-1 px-2 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded text-[10px] text-center cursor-pointer border border-slate-300">
                      Open WhatsApp chat
                    </button>
                  </div>

                  {/* Multi-channel alert badges */}
                  <div className="pt-1 border-t dark:border-slate-800 border-slate-200 text-[8px] dark:text-slate-400 text-slate-500 flex flex-wrap items-center gap-1">
                    <span>Also sent to:</span>
                    <span className="px-1.5 py-0.5 rounded dark:bg-slate-950 bg-slate-100 dark:text-emerald-400 text-emerald-800 border dark:border-slate-800 border-slate-300 font-medium">
                      Google Sheet
                    </span>
                    <span className="px-1.5 py-0.5 rounded dark:bg-slate-950 bg-slate-100 dark:text-teal-400 text-teal-800 border dark:border-slate-800 border-slate-300 font-medium">
                      M-Pesa Daraja Webhook
                    </span>
                    <span className="px-1.5 py-0.5 rounded dark:bg-slate-950 bg-slate-100 dark:text-sky-400 text-sky-800 border dark:border-slate-800 border-slate-300 font-medium">
                      Email & WhatsApp alert
                    </span>
                  </div>

                </div>

              </div>

            </div>

            <p className="text-xs dark:text-slate-400 text-slate-600 text-center mt-3">
              Each order lands in your dashboard with the photo, details, M-Pesa transaction ref and invoice. Export to a spreadsheet any time.
            </p>
          </div>

        </div>

        {/* BOTTOM STORY BANNER */}
        <div className="mt-8 sm:mt-12 p-4 sm:p-5 rounded-2xl dark:bg-teal-950/60 bg-white border dark:border-teal-800/60 border-slate-200 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold dark:text-teal-300 text-emerald-800">
            <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>How the information reaches you:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-full dark:bg-slate-900 bg-slate-100 border dark:border-teal-700/50 border-slate-300 dark:text-white text-slate-800 font-medium shadow-xs">
              1. TikTok Discovery
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="px-3 py-1.5 rounded-full dark:bg-slate-900 bg-slate-100 border dark:border-teal-700/50 border-slate-300 dark:text-white text-slate-800 font-medium shadow-xs">
              2. WhatsApp Order & Photo
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-500 text-slate-950 font-bold shadow-xs">
              3. M-Pesa Till 5412345 Paid
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="px-3 py-1.5 rounded-full dark:bg-slate-900 bg-slate-100 border dark:border-teal-700/50 border-slate-300 dark:text-white text-slate-800 font-medium shadow-xs">
              4. Dashboard & Sheets Synced
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
