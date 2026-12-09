import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  ChevronRight, 
  PlayCircle, 
  Bot, 
  LayoutDashboard, 
  Layers, 
  PhoneCall,
  Sparkles 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  onOpenContact: (topic?: string) => void;
  whatsappNumber: string;
  callNumber: string;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenContact,
  whatsappNumber: _whatsappNumber, 
  callNumber: _callNumber 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Lock body scroll and listen for escape key when mobile sidebar is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Clean 5 core navigation items requested for side menu
  const sideMenuLinks = [
    { 
      href: '#how-it-works', 
      label: 'How It Works', 
      desc: 'Step-by-step customer journey from video to finished order',
      tag: 'Story',
      icon: PlayCircle 
    },
    { 
      href: '#simulator', 
      label: 'Bot Demo', 
      desc: 'Live interactive WhatsApp conversation simulator',
      tag: 'Demo',
      icon: Bot 
    },
    { 
      href: '#dashboard', 
      label: 'Merchant Dashboard', 
      desc: 'Real-time orders, fulfillment & store metrics',
      tag: 'Live Orders',
      icon: LayoutDashboard 
    },
    { 
      href: '#comparison', 
      label: 'Why WhatsApp', 
      desc: 'High friction web checkouts vs instant WhatsApp chat',
      tag: 'Convenience',
      icon: Layers 
    },
    { 
      href: '#pricing', 
      label: 'Pricing', 
      desc: 'Starter KES 2,500/mo & Business KES 6,500/mo with 7-day free trial',
      tag: 'Free Trial',
      icon: Sparkles 
    },
    { 
      href: '#contact', 
      label: 'Contact', 
      desc: 'Request custom quote & book 15-min live demo',
      tag: 'Quote / Demo',
      icon: PhoneCall 
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b dark:border-teal-900/40 border-slate-200/80 dark:bg-slate-950/95 bg-white/95 backdrop-blur-md transition-colors duration-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Zone 1: Logo with theme-based image */}
          <a href="#" className="flex items-center group">
            <img
              src="/logo_white.png"
              alt="Nuricha Logo"
              className="w-32 h-32 object-contain transition-transform group-hover:scale-105 shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </a>

          {/* Zone 2: Clean text navigation links for desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium dark:text-slate-300 text-slate-600">
            <a href="#how-it-works" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
              How It Works
            </a>
            <a href="#simulator" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
              Bot Demo
            </a>
            <a href="#dashboard" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
              Merchant Dashboard
            </a>
            <a href="#comparison" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
              Why WhatsApp
            </a>
            <a href="#pricing" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
              Pricing
            </a>
            <a href="#contact" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
              Contact
            </a>
          </nav>

          {/* Zone 3: Dark/Light Mode Switcher & CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* THEME TOGGLE (Dark Mode vs White / Light Mode) */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'White / Light' : 'Dark'} mode`}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer dark:bg-slate-900 dark:border-slate-800 dark:text-amber-300 dark:hover:bg-slate-800 bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200 shadow-xs"
              title={`Toggle Theme (Current: ${theme === 'dark' ? 'Dark' : 'White / Light'})`}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                  <span className="hidden md:inline font-semibold">White Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="hidden md:inline font-semibold">Dark Mode</span>
                </>
              )}
            </button>

            {/* Clean Contact Action Button */}
            <button
              onClick={() => onOpenContact()}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 dark:bg-teal-400 dark:hover:bg-teal-300 dark:text-slate-950 rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"
            >
              Get In Touch
            </button>

            {/* Mobile & Tablet menu trigger button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 sm:px-3 sm:py-2 rounded-xl dark:bg-slate-900 bg-slate-100 dark:border-slate-800 border-slate-200 border dark:text-slate-200 dark:hover:text-white text-slate-800 hover:text-slate-950 transition-colors cursor-pointer shadow-xs flex items-center gap-1.5 active:scale-95"
                aria-label="Open side menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" />
                <span className="text-xs font-bold">Menu</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE & TABLET SIDEBAR NAVIGATION DRAWER */}
      {/* 1. Backdrop Overlay */}
      <div 
        className={`fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* 2. Slide-in Sidebar Sheet */}
      <aside
        aria-label="Navigation Drawer"
        className={`fixed top-0 right-0 bottom-0 h-screen h-[100dvh] z-[101] w-[85%] sm:w-96 max-w-sm dark:bg-slate-950 bg-white border-l dark:border-slate-800 border-slate-200 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 sm:p-5 border-b dark:border-slate-800 border-slate-200 flex items-center justify-between">
          <div className="flex items-center">
            <img
              src="/logo_white.png"
              alt="Nuricha Logo"
              className="w-24 h-24 object-contain shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-xl dark:bg-slate-900 bg-slate-100 dark:border-slate-800 border-slate-200 border dark:text-slate-400 dark:hover:text-white text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
            aria-label="Close navigation sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Scrollable Links - 5 Core Items */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5 divide-y divide-slate-100 dark:divide-slate-900/60">
          <div className="flex items-center justify-between px-2 pt-1 pb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider dark:text-slate-400 text-slate-500">
              Menu ({sideMenuLinks.length})
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full dark:bg-teal-950 dark:text-teal-300 dark:border-teal-800 border bg-emerald-50 text-emerald-800 border-emerald-200 font-bold">
              Direct Links
            </span>
          </div>

          <div className="pt-1.5 space-y-1.5">
            {sideMenuLinks.map((page) => {
              const Icon = page.icon;
              return (
                <a
                  key={page.href}
                  href={page.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-start gap-3 p-3 rounded-xl text-left dark:text-slate-200 text-slate-800 dark:hover:bg-slate-900 hover:bg-slate-100 dark:hover:text-teal-300 hover:text-emerald-700 transition-all group border border-transparent dark:hover:border-slate-800 hover:border-slate-200"
                >
                  <div className="w-9 h-9 rounded-xl dark:bg-slate-900 bg-slate-100 border dark:border-slate-800 border-slate-200 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 group-hover:dark:border-teal-500/40 group-hover:border-emerald-300 transition-all">
                    <Icon className="w-4 h-4 dark:text-teal-400 text-emerald-600" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-bold tracking-tight block truncate group-hover:dark:text-teal-300 group-hover:text-emerald-800">
                        {page.label}
                      </span>
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded-sm dark:bg-slate-900 dark:text-slate-400 bg-slate-200/80 text-slate-600 font-semibold shrink-0">
                        {page.tag}
                      </span>
                    </div>
                    <p className="text-[11px] dark:text-slate-400 text-slate-500 leading-snug line-clamp-1 mt-0.5">
                      {page.desc}
                    </p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-emerald-600 dark:group-hover:text-teal-400 transition-transform shrink-0 self-center" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-4 sm:p-5 border-t dark:border-slate-800 border-slate-200 dark:bg-slate-900/50 bg-slate-50 space-y-3.5">
          {/* Appearance Switcher */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold dark:text-slate-300 text-slate-700">Display Theme</span>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold dark:bg-slate-900 dark:border-slate-800 dark:text-amber-300 bg-white border border-slate-300 text-slate-800 shadow-2xs cursor-pointer hover:scale-105 transition-transform"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>White Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>

          {/* Primary CTA */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenContact();
            }}
            className="flex items-center justify-center gap-2 w-full py-3 text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 dark:bg-teal-400 dark:text-slate-950 text-white rounded-xl shadow-md cursor-pointer transition-transform active:scale-95"
          >
            Get In Touch / Proposal
          </button>
        </div>
      </aside>
    </>
  );
};
