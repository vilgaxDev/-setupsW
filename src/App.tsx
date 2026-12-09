import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryPipeline } from './components/StoryPipeline';
import { BotSimulator } from './components/BotSimulator';
import { MerchantDashboardDemo } from './components/MerchantDashboardDemo';
import { ComparisonSection } from './components/ComparisonSection';
import { RoiCalculator } from './components/RoiCalculator';
import { PricingSection } from './components/PricingSection';
import { ContactHub } from './components/ContactHub';
import { Footer } from './components/Footer';
import { DEFAULT_CONTACT_INFO } from './data/constants';
import { MessageSquare } from 'lucide-react';

export default function App() {
  const [whatsappNumber, setWhatsappNumber] = useState<string>(DEFAULT_CONTACT_INFO.whatsapp);
  const [callNumber, setCallNumber] = useState<string>(DEFAULT_CONTACT_INFO.callPhone);
  const [initialContactTopic, setInitialContactTopic] = useState<string | undefined>(undefined);

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanCall = callNumber.replace(/[^0-9]/g, '');

  const [isStoryPlaying, setIsStoryPlaying] = useState<boolean>(false);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToContact = (topic?: string) => {
    if (topic) {
      setInitialContactTopic(topic);
    }
    const elem = document.getElementById('contact');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSimulator = () => {
    const elem = document.getElementById('simulator');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToStoryAndPlay = () => {
    setIsStoryPlaying(true);
    const elem = document.getElementById('how-it-works');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white transition-colors duration-200">
      {/* Navigation */}
      <Navbar 
        onOpenContact={scrollToContact} 
        whatsappNumber={whatsappNumber}
        callNumber={callNumber}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onOpenContact={scrollToContact}
          onScrollToSimulator={scrollToSimulator}
          onPlayStoryDemo={scrollToStoryAndPlay}
          whatsappNumber={whatsappNumber}
          callNumber={callNumber}
        />

        {/* 2. Panoramic Customer Story Pipeline (From TikTok to Finished Order) */}
        <StoryPipeline 
          isPlayingProp={isStoryPlaying}
          onPlayingChange={setIsStoryPlaying}
          onScrollToSimulator={scrollToSimulator}
          whatsappNumber={whatsappNumber}
          callNumber={callNumber}
        />

        {/* 3. Live Interactive WhatsApp Bot Simulator */}
        <BotSimulator 
          contactNumber={whatsappNumber}
          whatsappNumber={whatsappNumber}
          callNumber={callNumber}
        />

        {/* 4. Real-time Merchant Dashboard Demo */}
        <MerchantDashboardDemo contactNumber={whatsappNumber} />

        {/* 5. Convenience vs Complicated Forms Comparison */}
        <ComparisonSection />

        {/* 6. Business Return & Time Saving Calculator */}
        <RoiCalculator
          onOpenContactWithVolume={(volume) =>
            scrollToContact(`Projected Volume: ${volume}`)
          }
        />

        {/* 7. Simple & Powerful WhatsApp Automation Pricing */}
        <PricingSection
          onSelectPlan={(plan, billing) =>
            scrollToContact(`Plan Selected: ${plan} (${billing}) - Start 7-Day Free Trial`)
          }
          onBookDemo={() => scrollToContact('Book 15-Min Live Demo')}
          whatsappNumber={whatsappNumber}
        />

        {/* 8. Comprehensive Contact Center (Primary Conversion Goal) */}
        <ContactHub
          initialTopic={initialContactTopic}
          whatsappNumber={whatsappNumber}
          callNumber={callNumber}
          onUpdateWhatsappNumber={(newNum) => setWhatsappNumber(newNum)}
          onUpdateCallNumber={(newNum) => setCallNumber(newNum)}
        />
      </main>

      {/* Footer */}
      <Footer 
        whatsappNumber={whatsappNumber}
        callNumber={callNumber}
      />

      {/* Floating Corner Action: Chat with us on WhatsApp */}
      <aside aria-label="Quick contact" className="fixed bottom-4 right-4 z-40">
        <a
          href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
            'Hi Ken Vilgax! I am on the Nuricha website and want to discuss setting up WhatsApp order automation.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-bold text-xs sm:text-sm rounded-full shadow-xl shadow-emerald-950/20 dark:shadow-emerald-950/60 transition-all hover:scale-105 active:scale-95 group cursor-pointer"
          title="Chat with us on WhatsApp"
        >
          <MessageSquare className="w-4 h-4 fill-white dark:fill-slate-950 group-hover:rotate-12 transition-transform" />
          <span>Chat with us on WhatsApp</span>
        </a>
      </aside>
    </div>
  );
}
