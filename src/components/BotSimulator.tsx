import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Phone, CheckCheck, 
  Paperclip, RefreshCw, Play, Image as ImageIcon, Sun, Moon 
} from 'lucide-react';
import { BOT_SUGGESTIONS, DEFAULT_CONTACT_INFO } from '../data/constants';
import { ChatMessage } from '../types';
import { useTheme } from '../context/ThemeContext';

interface BotSimulatorProps {
  contactNumber?: string;
  whatsappNumber?: string;
  callNumber?: string;
}

export const BotSimulator: React.FC<BotSimulatorProps> = ({ 
  contactNumber,
  whatsappNumber = '0722830744',
  callNumber = '+254 705 790 881'
}) => {
  const { isDark } = useTheme();
  // Allow toggling phone simulator theme or sync with global theme
  const [phoneTheme, setPhoneTheme] = useState<'dark' | 'light'>(isDark ? 'dark' : 'light');

  // Sync phone theme when global theme changes
  useEffect(() => {
    setPhoneTheme(isDark ? 'dark' : 'light');
  }, [isDark]);

  const effectiveWhatsapp = whatsappNumber || contactNumber || DEFAULT_CONTACT_INFO.whatsapp;
  const effectiveCall = callNumber || DEFAULT_CONTACT_INFO.callPhone;
  const cleanPhone = effectiveWhatsapp.replace(/[^0-9]/g, '');
  const cleanCall = effectiveCall.replace(/[^0-9]/g, '');

  const isPhoneDark = phoneTheme === 'dark';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'bot',
      text: 'Welcome to Nuricha! 👋\n\nI can help you find information, products, bulk prices, and order updates directly here on WhatsApp.\n\nWhat would you like to do today?',
      time: '9:40 AM',
      options: [
        'Find something',
        'Make a request',
        'Pay with M-Pesa',
        'Find videos',
        'Get information',
        'Track my order',
        'Talk to an agent',
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isPlayingStory, setIsPlayingStory] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  // Clear all pending timeouts when component unmounts or story is reset
  const clearAllTimeouts = () => {
    timeoutRefs.current.forEach((timeout) => clearTimeout(timeout));
    timeoutRefs.current = [];
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearAllTimeouts();
  }, []);

  const handleSend = (textToSend?: string, customImage?: string) => {
    const text = textToSend || input.trim();
    if (!text && !customImage) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: text || 'Like this one',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      imageUrl: customImage,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Contextual bot answering logic
    setTimeout(() => {
      let botResponse = '';
      let botOptions: string[] | undefined = undefined;
      const lower = text.toLowerCase();

      // Check if photo was sent
      if (customImage || lower.includes('photo') || lower.includes('like this one')) {
        botResponse = 'Thanks! Please fill in your order details so we can deliver to your area in Nairobi.';
        botOptions = ['Open order form', 'Check chair warranty', 'Ask for discount'];
      } else {
        // Predefined suggestions check
        const matched = BOT_SUGGESTIONS.find(
          (s) =>
            lower.includes(s.label.toLowerCase()) ||
            lower.includes(s.prompt.toLowerCase()) ||
            s.prompt.toLowerCase().includes(lower)
        );

        if (matched) {
          botResponse = matched.reply;
        } else if (lower.includes('chair') || lower.includes('furniture') || lower.includes('office')) {
          botResponse =
            'Welcome to Nuricha! Send a photo of what you want, or tell me what you need.';
          botOptions = ['Send Chair Photo', 'How much would 50 chairs cost?', 'Delivery in Nairobi'];
        } else if (lower.includes('track') || lower.includes('order') || lower.includes('where is')) {
          botResponse =
            "Order #1042 for Amina Otieno (20 x Mesh Chair) is on its way. Arriving today by 5 PM in Westlands!";
        } else if (lower.includes('price') || lower.includes('cost') || lower.includes('how much')) {
          botResponse =
            'For 20 ergonomic chairs, bulk rate is KES 4,500 each. Total: KES 90,000 including Nairobi delivery. Pay easily via Lipa Na M-Pesa Buy Goods Till: 5412345 or STK Push!';
          botOptions = ['Open order form', 'Pay with Till 5412345', 'Talk to an agent'];
        } else if (lower.includes('mpesa') || lower.includes('till') || lower.includes('paybill') || lower.includes('pay')) {
          botResponse =
            'We accept Lipa Na M-Pesa! 🟢\n• Buy Goods Till: 5412345 (NURICHA AUTOMATION LTD)\n• Paybill: 247247 | Account: NURICHA\n• Instant STK Push: Prompt sent directly to your phone.\n\nOnce paid, your official receipt is sent on WhatsApp and synchronized with your orders sheet in real time!';
          botOptions = ['Open order form', 'Track my order', 'Talk to an agent'];
        } else if (lower.includes('agent') || lower.includes('human') || lower.includes('person') || lower.includes('ken')) {
          botResponse = `Ken Vilgax from Nuricha is available! You can reach out directly via WhatsApp at ${contactNumber} or email sales@nuricha.com. Would you like to call now?`;
        } else {
          botResponse = `Thanks for your inquiry! I've noted: "${text}". A Nuricha team member has been alerted and will send full details right here. Anything else you need in the meantime?`;
        }
      }

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: botResponse,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        options: botOptions,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  // Run the full story automatically
  const handlePlayStory = () => {
    // Scroll to simulator section first
    const elem = document.getElementById('simulator');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }

    // Clear any existing timeouts
    clearAllTimeouts();
    
    setIsPlayingStory(true);
    setMessages([]);

    const storySequence = [
      {
        delay: 500,
        action: () => {
          setMessages([
            {
              id: 's-1',
              sender: 'user',
              text: 'Hi! I saw your video on TikTok. I need 20 office chairs.',
              time: '9:41 AM',
            },
          ]);
          setIsTyping(true);
        },
      },
      {
        delay: 1700,
        action: () => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: 's-2',
              sender: 'bot',
              text: 'Welcome to Nuricha! Send a photo of what you want, or tell me what you need.',
              time: '9:41 AM',
            },
          ]);
        },
      },
      {
        delay: 3000,
        action: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: 's-3',
              sender: 'user',
              text: 'Like this one. Deliver to Westlands.',
              time: '9:42 AM',
              imageUrl: '/src/assets/images/nuricha_retail_office_1790958269344.jpg',
            },
          ]);
          setIsTyping(true);
        },
      },
      {
        delay: 4300,
        action: () => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: 's-4',
              sender: 'bot',
              text: 'Thanks! Please fill in your order details.',
              time: '9:42 AM',
              options: ['Open order form'],
            },
          ]);
        },
      },
      {
        delay: 5600,
        action: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: 's-5',
              sender: 'user',
              text: 'Order details:\nAmina Otieno\n20 x Mesh Chair, Westlands\nFri, 2 Oct',
              time: '9:44 AM',
            },
          ]);
          setIsTyping(true);
        },
      },
      {
        delay: 7000,
        action: () => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: 's-6',
              sender: 'bot',
              text: 'Order #1042 generated! Total: KES 90,000 (20 chairs @ KES 4,500).\n\n💳 Lipa Na M-Pesa:\nBuy Goods Till: 5412345 (Nuricha Furniture)\nOr reply "STK" for instant push prompt to 0712 345 678.',
              time: '9:44 AM',
              options: ['Paid via Till 5412345', 'Send STK Push'],
            },
          ]);
          setIsTyping(true);
        },
      },
      {
        delay: 8600,
        action: () => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: 's-7',
              sender: 'user',
              text: 'QK87JH29LM Confirmed. KES 90,000 sent to Till 5412345 NURICHA FURNITURE on 2/10/26.',
              time: '9:45 AM',
            },
          ]);
          setIsTyping(true);
        },
      },
      {
        delay: 10000,
        action: () => {
          setIsTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              id: 's-8',
              sender: 'bot',
              text: '✅ M-Pesa Till Payment Verified! Ref: QK87JH29LM.\n\nOrder #1042 confirmed. Official Tax Invoice is attached below & synced to Google Sheet. Chairs dispatched to Westlands rider.',
              time: '9:45 AM',
              invoiceCard: {
                invoiceNumber: '#INV-1042',
                customerName: 'Amina Otieno',
                item: 'Mesh Executive Chair',
                quantity: 20,
                totalKes: 90000,
                mpesaRef: 'QK87JH29LM',
                tillNumber: '5412345',
                status: 'PAID',
                date: '02 Oct 2026',
              },
            },
          ]);
          setIsPlayingStory(false);
        },
      },
    ];

    storySequence.forEach((item) => {
      const timeoutId = setTimeout(item.action, item.delay);
      timeoutRefs.current.push(timeoutId);
    });
  };

  const handleSendPhotoSample = () => {
    handleSend('Like this one', '/src/assets/images/nuricha_retail_office_1790958269344.jpg');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        handleSend('Like this one. Deliver to Nairobi.', dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirmOrderForm = () => {
    setShowOrderModal(false);
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: 'Order details:\nAmina Otieno\n20 x Mesh Chair, Westlands\nFri, 2 Oct',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: 'Order #1042 confirmed! Total: KES 90,000.\n\n💳 Lipa Na M-Pesa Buy Goods Till: 5412345 (Nuricha Furniture)\nPayment verified (Ref: QK87JH29LM). Official Tax Invoice is attached below:',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          options: ['Track my order', 'Talk to an agent'],
          invoiceCard: {
            invoiceNumber: '#INV-1042',
            customerName: 'Amina Otieno',
            item: 'Mesh Executive Chair',
            quantity: 20,
            totalKes: 90000,
            mpesaRef: 'QK87JH29LM',
            tillNumber: '5412345',
            status: 'PAID',
            date: '02 Oct 2026',
          },
        },
      ]);
    }, 700);
  };

  const handleReset = () => {
    // Clear any pending timeouts
    clearAllTimeouts();
    setIsPlayingStory(false);
    setIsTyping(false);
    
    setMessages([
      {
        id: 'm-1',
        sender: 'bot',
        text: 'Welcome to Nuricha! 👋\n\nI can help you find information, products, bulk prices, and order updates directly here on WhatsApp.\n\nWhat would you like to do today?',
        time: '9:40 AM',
        options: [
          'Find something',
          'Make a request',
          'Find videos',
          'Get information',
          'Track my order',
          'Talk to an agent',
        ],
      },
    ]);
  };

  return (
    <section id="simulator" className="py-20 dark:bg-slate-950 bg-white border-b dark:border-slate-800 border-slate-200 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-semibold dark:text-teal-400 text-emerald-700 tracking-wider uppercase">
            Live Interactive Simulator
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            Experience What Your Customers See
          </h2>
          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base">
            Test the live WhatsApp flow below. Tap any sample question, upload a reference photo, or play the complete TikTok-to-finished-order story automatically.
          </p>
        </div>

        {/* Feature Banner: 1-Click Story Runner */}
        <div className="max-w-xl mx-auto mb-8 p-3 rounded-2xl dark:bg-gradient-to-r dark:from-teal-950/80 dark:via-slate-900 dark:to-emerald-950/80 bg-gradient-to-r from-emerald-50 via-teal-50 to-white dark:border-teal-500/40 border-emerald-200 shadow-md flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-400 text-slate-950 flex items-center justify-center font-bold shadow-xs">
              🎬
            </div>
            <div>
              <span className="text-xs font-bold dark:text-white text-slate-900 block">Full Story Mode Demo</span>
              <span className="text-[11px] dark:text-teal-300 text-emerald-800">
                Watch TikTok inquiry &rarr; Chair photo &rarr; Order #1042 confirmation
              </span>
            </div>
          </div>

          <button
            onClick={handlePlayStory}
            disabled={isPlayingStory}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
              isPlayingStory
                ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                : 'bg-teal-400 hover:bg-teal-300 text-slate-950 shadow-md shadow-teal-500/20'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            <span>{isPlayingStory ? 'Playing...' : 'Play Story Demo'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Canned Prompts & Photo Buttons */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Photo Sender (Solves: "client gets the image") */}
            <div className="p-4 rounded-2xl dark:bg-teal-950/30 bg-emerald-50/70 dark:border-teal-700/50 border-emerald-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider dark:text-teal-300 text-emerald-800 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
                  Test Image Submission
                </span>
                <span className="text-[10px] dark:text-slate-400 text-slate-500">Customer photo workflow</span>
              </div>
              <p className="text-xs dark:text-slate-300 text-slate-600">
                Simulate a customer sending a chair reference photo into WhatsApp:
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={handleSendPhotoSample}
                  className="p-2.5 rounded-xl dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-teal-500/30 dark:text-teal-200 bg-white hover:bg-slate-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                >
                  <ImageIcon className="w-4 h-4 text-emerald-600 dark:text-teal-400" />
                  <span>Send Chair Photo</span>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2.5 rounded-xl dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-300 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                >
                  <Paperclip className="w-4 h-4 text-slate-500" />
                  <span>Upload Custom Pic</span>
                </button>

                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Brochure Prompt Guide */}
            <div className="p-5 rounded-2xl dark:bg-slate-900 bg-slate-50 dark:border-slate-800 border-slate-200 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold dark:text-white text-slate-900 uppercase tracking-wider">
                  Brochure Prompt Guide
                </h3>
                <span className="text-xs dark:text-teal-400 text-emerald-700 font-semibold">Click to test live</span>
              </div>
              <p className="text-xs dark:text-slate-400 text-slate-600">
                These are the exact prompts your customers use on WhatsApp without filling forms:
              </p>

              <div className="space-y-2 pt-1">
                {BOT_SUGGESTIONS.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(item.prompt)}
                    className="w-full text-left p-3 rounded-xl dark:bg-slate-950/70 dark:hover:bg-teal-950/40 dark:border-slate-800/80 dark:hover:border-teal-500/60 bg-white hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-300 transition-all text-xs cursor-pointer group shadow-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold dark:text-teal-300 text-emerald-800 group-hover:text-emerald-950">
                        {item.label}
                      </span>
                      <span className="text-[10px] dark:text-slate-500 text-slate-400 group-hover:text-emerald-600 font-semibold">Send →</span>
                    </div>
                    <div className="dark:text-slate-300 text-slate-600 text-[11px] italic">
                      "{item.prompt}"
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Connect Action */}
            <div className="p-4 rounded-xl dark:bg-emerald-950/40 bg-emerald-50 border dark:border-emerald-800/50 border-emerald-200 flex items-center justify-between text-xs shadow-xs">
              <div className="space-y-0.5">
                <span className="font-semibold dark:text-emerald-300 text-emerald-800 block">Deploy on your number?</span>
                <span className="dark:text-slate-400 text-slate-600 text-[11px]">Keep your existing WhatsApp Business</span>
              </div>
              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  'Hi Ken Vilgax! I tried your WhatsApp bot simulator on your website and want this configured for my business.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition-colors shrink-0 shadow-sm"
              >
                Launch on Mine
              </a>
            </div>
          </div>

          {/* Right Column: WhatsApp Phone Simulator Container */}
          <div className="lg:col-span-7">
            <div className={`max-w-md mx-auto rounded-[2.5rem] p-3 shadow-2xl border-4 transition-colors relative ${
              isPhoneDark
                ? 'bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950 border-slate-800 shadow-teal-950/30'
                : 'bg-gradient-to-b from-slate-300 via-slate-200 to-slate-400 border-slate-300 shadow-slate-300/80'
            }`}>
              
              {/* Speaker / camera notch */}
              <div className={`w-32 h-4 mx-auto rounded-b-xl absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center ${
                isPhoneDark ? 'bg-slate-900' : 'bg-slate-300'
              }`}>
                <div className={`w-12 h-1 rounded-full ${isPhoneDark ? 'bg-slate-700' : 'bg-slate-500'}`} />
              </div>

              {/* Phone Screen (Dual Theme: Authentic WhatsApp Dark & Light) */}
              <div className={`rounded-[2rem] overflow-hidden flex flex-col h-[600px] border transition-colors ${
                isPhoneDark
                  ? 'bg-[#0b141a] border-slate-900 text-white'
                  : 'bg-[#efeae2] border-slate-300 text-slate-900'
              }`}>
                
                {/* WhatsApp Top App Bar */}
                <div className={`px-4 py-3 pt-6 flex items-center justify-between shrink-0 border-b text-white ${
                  isPhoneDark
                    ? 'bg-[#1f2c34] border-slate-800'
                    : 'bg-[#008069] border-[#00705a] shadow-xs'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-black text-xs ${
                      isPhoneDark
                        ? 'bg-gradient-to-br from-teal-400 to-emerald-600 text-slate-950'
                        : 'bg-white text-[#008069] shadow-xs'
                    }`}>
                      N
                    </div>
                    <div>
                      <div className="text-sm font-bold flex items-center gap-1.5 leading-tight">
                        <span>Nuricha</span>
                        <span className={`text-[10px] px-1 py-0.2 rounded font-normal ${
                          isPhoneDark ? 'bg-teal-900/80 text-teal-300' : 'bg-white/20 text-white'
                        }`}>
                          Official
                        </span>
                      </div>
                      <div className={`text-[11px] font-medium ${isPhoneDark ? 'text-teal-400' : 'text-teal-100'}`}>
                        {isTyping ? 'typing...' : `${effectiveWhatsapp} · online`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-white">
                    {/* In-phone WhatsApp Theme Switcher */}
                    <button
                      onClick={() => setPhoneTheme(isPhoneDark ? 'light' : 'dark')}
                      title={`WhatsApp UI: ${isPhoneDark ? 'Dark Theme (Click for Light)' : 'Light Theme (Click for Dark)'}`}
                      className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {isPhoneDark ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-white" />}
                    </button>

                    <a
                      href={`tel:${cleanCall}`}
                      title={`Direct Call: ${effectiveCall}`}
                      className="hover:scale-110 transition-transform p-1"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <button
                      onClick={handleReset}
                      title="Restart Demo"
                      className="hover:scale-110 transition-transform p-1 cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* WhatsApp Chat Messages Flow */}
                <div
                  ref={chatContainerRef}
                  className="flex-1 overflow-y-auto p-4 space-y-3 text-xs"
                  style={{
                    backgroundImage: isPhoneDark 
                      ? `radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)`
                      : `radial-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px)`,
                    backgroundSize: '16px 16px',
                  }}
                >
                  <div className="text-center">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] shadow-xs ${
                      isPhoneDark ? 'bg-[#182229] text-slate-400' : 'bg-white/80 text-slate-600'
                    }`}>
                      TODAY · NAIROBI COMMERCE ASSISTANT
                    </span>
                  </div>

                  {messages.map((msg) => {
                    const isUser = msg.sender === 'user';
                    return (
                      <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`max-w-[85%] rounded-2xl p-3 shadow-md ${
                            isUser
                              ? isPhoneDark ? 'bg-[#005c4b] text-white rounded-tr-none' : 'bg-[#d9fdd3] text-slate-900 rounded-tr-none shadow-xs'
                              : isPhoneDark ? 'bg-[#202c33] text-slate-100 rounded-tl-none border border-slate-700/50' : 'bg-white text-slate-900 rounded-tl-none border border-slate-200 shadow-xs'
                          }`}
                        >
                          {/* Image preview in chat if present */}
                          {msg.imageUrl && (
                            <div className="mb-2 rounded-xl overflow-hidden border border-emerald-500/60 bg-slate-950">
                              <img
                                src={msg.imageUrl}
                                alt="Client sent photo"
                                className="w-full max-h-40 object-cover"
                              />
                            </div>
                          )}

                          <div className="whitespace-pre-line leading-relaxed">{msg.text}</div>

                          {/* Official WhatsApp PDF Tax Invoice Card if present */}
                          {msg.invoiceCard && (
                            <div className="mt-2.5 p-2 rounded-xl bg-slate-900 border border-teal-500/40 text-white space-y-2 shadow-md">
                              {/* Document Bar */}
                              <div className="p-2 rounded-lg bg-black/60 border border-slate-800 flex items-center justify-between">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="w-7 h-7 rounded bg-rose-600 text-white flex items-center justify-center font-black text-[9px] shrink-0">
                                    PDF
                                  </div>
                                  <div className="min-w-0">
                                    <span className="font-bold text-[11px] block truncate">
                                      INVOICE-{msg.invoiceCard.invoiceNumber.replace('#INV-', '')}-NURICHA.pdf
                                    </span>
                                    <span className="text-[9px] text-slate-400 block">
                                      1 page · 48 KB · Tax Invoice
                                    </span>
                                  </div>
                                </div>
                                <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 font-bold text-[8px]">
                                  PAID ✓
                                </span>
                              </div>

                              {/* Document Details */}
                              <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-800 text-[10px] space-y-1">
                                <div className="flex justify-between font-bold">
                                  <span className="text-teal-300">Invoice {msg.invoiceCard.invoiceNumber}</span>
                                  <span className="text-emerald-400">KES {msg.invoiceCard.totalKes.toLocaleString()}.00</span>
                                </div>
                                <div className="text-slate-300 flex justify-between">
                                  <span>Client: {msg.invoiceCard.customerName}</span>
                                  <span>{msg.invoiceCard.quantity}x {msg.invoiceCard.item}</span>
                                </div>
                                <div className="text-[9px] font-mono text-teal-300 flex justify-between pt-1 border-t border-slate-800">
                                  <span>Till: {msg.invoiceCard.tillNumber}</span>
                                  <span>Ref: {msg.invoiceCard.mpesaRef}</span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between text-[9px] text-emerald-400 px-1">
                                <span>✓ Auto-logged to Google Sheets</span>
                                <span className="text-slate-400">{msg.invoiceCard.date}</span>
                              </div>
                            </div>
                          )}

                          {/* Quick Option Buttons inside Bot Bubble */}
                          {msg.options && (
                            <div className={`mt-3 pt-2 border-t grid grid-cols-2 gap-1.5 ${
                              isPhoneDark ? 'border-slate-700/60' : 'border-slate-200'
                            }`}>
                              {msg.options.map((opt, i) => (
                                <button
                                  key={i}
                                  onClick={() => {
                                    if (opt === 'Open order form') {
                                      setShowOrderModal(true);
                                    } else if (opt === 'Send Chair Photo') {
                                      handleSendPhotoSample();
                                    } else {
                                      handleSend(opt);
                                    }
                                  }}
                                  className={`text-[11px] py-1 px-2 rounded-lg text-center font-medium transition-colors cursor-pointer ${
                                    isPhoneDark
                                      ? 'bg-[#111b21] hover:bg-teal-900/60 text-teal-300 border border-teal-800/40'
                                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 shadow-2xs'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}

                          <div className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${
                            isPhoneDark ? 'text-slate-400' : 'text-slate-500'
                          }`}>
                            <span>{msg.time}</span>
                            {isUser && <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {isTyping && (
                    <div className={`flex items-center gap-1.5 px-3 py-2 rounded-xl rounded-tl-none w-24 ${
                      isPhoneDark ? 'bg-[#202c33] text-slate-400' : 'bg-white text-slate-500 border border-slate-200'
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                    </div>
                  )}
                </div>

                {/* In-Chat Order Form Modal if triggered */}
                {showOrderModal && (
                  <div className={`p-3 border-t space-y-2 text-xs animate-fadeIn ${
                    isPhoneDark ? 'bg-[#1f2c34] border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-md'
                  }`}>
                    <div className="flex items-center justify-between font-bold dark:text-teal-300 text-emerald-800">
                      <span>Nuricha In-Chat Order Form</span>
                      <button
                        onClick={() => setShowOrderModal(false)}
                        className="text-slate-400 hover:text-slate-800 dark:hover:text-white"
                      >
                        ✕
                      </button>
                    </div>
                    <div className={`p-2.5 rounded-lg space-y-1.5 text-[11px] border ${
                      isPhoneDark 
                        ? 'bg-slate-900 border-slate-700 text-slate-300' 
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}>
                      <div>Name: <span className="font-semibold dark:text-white text-slate-900">Amina Otieno</span></div>
                      <div>Item: <span className="font-semibold text-emerald-600">20 x Mesh Office Chair</span></div>
                      <div>Delivery Area: <span className="font-semibold dark:text-white text-slate-900">Westlands, Nairobi</span></div>
                      <div>Preferred Date: <span className="font-semibold dark:text-white text-slate-900">Friday, 2 Oct</span></div>
                    </div>
                    <button
                      onClick={handleConfirmOrderForm}
                      className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer shadow-sm transition-all"
                    >
                      Confirm Order & Generate Invoice
                    </button>
                  </div>
                )}

                {/* WhatsApp Chat Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className={`p-2.5 flex items-center gap-2 border-t text-xs ${
                    isPhoneDark 
                      ? 'bg-[#202c33] border-slate-800' 
                      : 'bg-[#f0f2f5] border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleSendPhotoSample}
                    title="Send Chair Photo"
                    className="p-1.5 text-emerald-600 dark:text-teal-400 hover:opacity-80 transition-opacity"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>

                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message or tap prompts..."
                    className={`flex-1 text-xs px-3.5 py-2.5 rounded-xl outline-none transition-colors ${
                      isPhoneDark 
                        ? 'bg-[#2a3942] text-white placeholder-slate-400 focus:ring-1 focus:ring-teal-400' 
                        : 'bg-white text-slate-900 placeholder-slate-400 border border-slate-200 focus:ring-1 focus:ring-emerald-500'
                    }`}
                  />

                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className={`p-2.5 rounded-full transition-all cursor-pointer ${
                      input.trim()
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 scale-100 shadow-xs'
                        : 'bg-slate-400/30 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

              </div>
            </div>

            {/* Bottom Real WhatsApp Launcher */}
            <div className="text-center mt-4">
              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  'Hi Ken Vilgax! I tried your live WhatsApp demo on your site. Please send me pricing and how to set this up for my store.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold dark:text-emerald-400 text-emerald-700 hover:underline underline-offset-4"
              >
                <span>Continue this conversation on real WhatsApp ({effectiveWhatsapp})</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
