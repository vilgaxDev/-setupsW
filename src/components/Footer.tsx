import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight } from 'lucide-react';
import { DEFAULT_CONTACT_INFO } from '../data/constants';

interface FooterProps {
  whatsappNumber: string;
  callNumber: string;
}

export const Footer: React.FC<FooterProps> = ({ whatsappNumber, callNumber }) => {
  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanCall = callNumber.replace(/[^0-9]/g, '');

  return (
    <footer className="dark:bg-slate-950 bg-slate-50 border-t dark:border-slate-800 border-slate-200/90 dark:text-slate-400 text-slate-600 text-xs py-14 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b dark:border-slate-800/80 border-slate-200">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center p-0.5 shadow-sm">
                <svg viewBox="0 0 100 100" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M30 65C30 50 40 40 55 40C70 40 78 50 78 65C78 78 68 85 55 85C42 85 30 78 30 65Z"
                    stroke="#022c22"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <circle cx="35" cy="35" r="14" fill="#022c22" />
                  <path
                    d="M35 35C35 22 45 15 60 15C75 15 85 24 85 40V65"
                    stroke="#022c22"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight dark:text-white text-slate-900 font-heading">
                Nuricha
              </span>
            </div>

            <p className="text-xs dark:text-teal-400 text-emerald-800 font-semibold">
              Social Commerce & Order Automation
            </p>

            <p className="text-xs dark:text-slate-400 text-slate-600 max-w-sm leading-relaxed">
              Ask. Find. Request. Track. All on WhatsApp. The complete social commerce automation system turning TikTok video viewers into completed orders with automatic merchant dashboard synchronization.
            </p>

            <div className="pt-1 flex items-center gap-2 dark:text-slate-500 text-slate-500 text-[11px]">
              <MapPin className="w-3.5 h-3.5 dark:text-teal-400 text-emerald-600" />
              <span>Nairobi, Kenya · East Africa</span>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <div className="text-xs font-bold dark:text-white text-slate-900 uppercase tracking-wider">
              Navigation
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#how-it-works" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
                  How It Works (Story Mode)
                </a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
                  WhatsApp Bot Simulator
                </a>
              </li>
              <li>
                <a href="#dashboard" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
                  Merchant Order Dashboard
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-emerald-600 dark:hover:text-teal-400 transition-colors">
                  ROI & Time-Saving Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold dark:text-white text-slate-900 uppercase tracking-wider">
                Direct Contact
              </span>
              <span className="px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-500/40 bg-emerald-100 text-emerald-800 border border-emerald-300 text-[9px] font-bold">
                On Call 24/7
              </span>
            </div>
            <div className="space-y-2.5">
              <a
                href={`https://wa.me/${cleanWhatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 dark:text-slate-300 text-slate-700 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>WhatsApp 24/7: <strong className="font-mono text-emerald-700 dark:text-emerald-400">{whatsappNumber}</strong></span>
              </a>

              <a
                href={`tel:${cleanCall}`}
                className="flex items-center gap-2 dark:text-slate-300 text-slate-700 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>On Call 24/7: <strong className="font-mono text-teal-700 dark:text-teal-300">{callNumber}</strong></span>
              </a>

              <a
                href={`mailto:${DEFAULT_CONTACT_INFO.email}`}
                className="flex items-center gap-2 dark:text-slate-300 text-slate-700 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                <span className="truncate">{DEFAULT_CONTACT_INFO.email}</span>
              </a>

              <div className="text-[11px] dark:text-slate-400 text-slate-500 pt-1">
                Representative: <span className="dark:text-slate-200 text-slate-900 font-semibold">Ken </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs dark:text-slate-500 text-slate-500">
          <div>
            © {new Date().getFullYear()} Nuricha. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="#contact" className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors">
              Request Demo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
