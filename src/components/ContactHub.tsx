import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  CheckCircle2,
  Send,
  Sparkles,
  Building,
  User as UserIcon,
  ChevronRight,
  Copy,
  Check,
  Settings2,
  Download,
  ExternalLink,
  AlertCircle,
  AlertTriangle,
  LogOut,
  Video,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { DEFAULT_CONTACT_INFO } from '../data/constants';
import { ContactInquiry, DemoBooking } from '../types';
import {
  initAuth,
  googleSignIn,
  logout,
  getAccessToken,
  getCurrentUser,
} from '../services/googleAuth';
import {
  createGoogleCalendarWalkthrough,
  sendGmailWalkthroughConfirmation,
  sendGmailInquiryNotification,
  checkCalendarConflict,
  CreatedEventResult,
} from '../services/googleWorkspace';
import { GoogleSignInButton } from './GoogleSignInButton';
import type { User } from 'firebase/auth';

interface ContactHubProps {
  initialTopic?: string;
  whatsappNumber?: string;
  callNumber?: string;
  onUpdateWhatsappNumber?: (newNumber: string) => void;
  onUpdateCallNumber?: (newNumber: string) => void;
}

// 15-Minute walkthrough slots across Kenyan business hours (EAT UTC+3)
export const DEMO_TIME_SLOTS = [
  '9:00 AM - 9:15 AM',
  '9:30 AM - 9:45 AM',
  '10:00 AM - 10:15 AM',
  '10:30 AM - 10:45 AM',
  '11:00 AM - 11:15 AM',
  '11:30 AM - 11:45 AM',
  '2:00 PM - 2:15 PM',
  '2:30 PM - 2:45 PM',
  '3:00 PM - 3:15 PM',
  '3:30 PM - 3:45 PM',
  '4:00 PM - 4:15 PM',
  '4:30 PM - 4:45 PM',
  '5:00 PM - 5:15 PM',
  '7:00 PM - 7:15 PM (Evening)',
];

// Sample existing bookings to demonstrate realistic collision prevention
const DEFAULT_BOOKED_SESSIONS: DemoBooking[] = [
  {
    id: 'DEMO-1001',
    name: 'Amina Otieno',
    email: 'amina@store.co.ke',
    phone: '0712 345 678',
    date: '2026-10-06',
    timeSlot: '9:00 AM - 9:15 AM',
    channel: 'WhatsApp Call',
  },
  {
    id: 'DEMO-1002',
    name: 'Peter Kamau',
    email: 'kamau@furniture.ke',
    phone: '0722 890 123',
    date: '2026-10-06',
    timeSlot: '11:00 AM - 11:15 AM',
    channel: 'Google Meet',
  },
];

export const ContactHub: React.FC<ContactHubProps> = ({
  initialTopic,
  whatsappNumber = '0722830744',
  callNumber = '+254 705 790 881',
  onUpdateWhatsappNumber,
  onUpdateCallNumber,
}) => {
  const [activeTab, setActiveTab] = useState<'quote' | 'demo' | 'inbox'>('quote');

  // Google Workspace Auth State
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [hasToken, setHasToken] = useState<boolean>(false);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Custom contact number modal / state
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [tempWhatsapp, setTempWhatsapp] = useState(whatsappNumber);
  const [tempCall, setTempCall] = useState(callNumber);

  // Quote form state
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Furniture & Home Decor');
  const [monthlyOrders, setMonthlyOrders] = useState('20 - 100 orders/month');
  const [notes, setNotes] = useState(
    initialTopic ? `Hi Ken, I would like to inquire about: ${initialTopic}` : ''
  );
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<ContactInquiry | null>(null);
  const [quoteGmailSent, setQuoteGmailSent] = useState(false);

  // Demo booking state
  const [demoName, setDemoName] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoPhone, setDemoPhone] = useState('');
  const [demoDate, setDemoDate] = useState('2026-10-06');
  const [demoTime, setDemoTime] = useState('9:30 AM - 9:45 AM');
  const [demoChannel, setDemoChannel] = useState<'WhatsApp Call' | 'Google Meet' | 'Phone Call'>('WhatsApp Call');
  const [isScheduling, setIsScheduling] = useState(false);
  const [bookedDemo, setBookedDemo] = useState<DemoBooking | null>(null);
  const [createdCalendarEvent, setCreatedCalendarEvent] = useState<CreatedEventResult | null>(null);
  const [demoGmailSent, setDemoGmailSent] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Collision Prevention System state
  const [bookedDemosList, setBookedDemosList] = useState<DemoBooking[]>(() => {
    try {
      const saved = localStorage.getItem('nuricha_booked_demos');
      return saved ? JSON.parse(saved) : DEFAULT_BOOKED_SESSIONS;
    } catch {
      return DEFAULT_BOOKED_SESSIONS;
    }
  });

  const [isCheckingGoogleConflict, setIsCheckingGoogleConflict] = useState(false);
  const [googleConflictEvent, setGoogleConflictEvent] = useState<string | null>(null);

  // Confirmation modal states (MANDATORY per Workspace guidelines)
  const [showCalendarConfirmModal, setShowCalendarConfirmModal] = useState(false);
  const [showConnectGoogleModal, setShowConnectGoogleModal] = useState(false);

  // Stored inquiries for live review
  const [savedInquiries, setSavedInquiries] = useState<ContactInquiry[]>(() => {
    try {
      const stored = localStorage.getItem('nuricha_inquiries');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [copiedText, setCopiedText] = useState(false);

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');
  const cleanCall = callNumber.replace(/[^0-9]/g, '');

  // Calculate Collision States
  const localConflictBooking = bookedDemosList.find(
    (b) => b.date === demoDate && b.timeSlot === demoTime
  );
  const hasLocalConflict = Boolean(localConflictBooking);
  const hasGoogleConflict = Boolean(googleConflictEvent);
  const isSlotCollided = hasLocalConflict || hasGoogleConflict;

  // Open slots for the currently selected date
  const openSlotsForDate = DEMO_TIME_SLOTS.filter((slot) => {
    return !bookedDemosList.some((b) => b.date === demoDate && b.timeSlot === slot);
  });

  // Check Google Calendar conflict asynchronously whenever slot, date, or auth changes
  useEffect(() => {
    let isMounted = true;
    if (!hasToken) {
      setGoogleConflictEvent(null);
      return;
    }

    setIsCheckingGoogleConflict(true);
    checkCalendarConflict(demoDate, demoTime)
      .then((res) => {
        if (isMounted) {
          if (res.isConflict) {
            setGoogleConflictEvent(res.conflictingEvent || 'Existing Scheduled Event');
          } else {
            setGoogleConflictEvent(null);
          }
        }
      })
      .catch(() => {
        if (isMounted) setGoogleConflictEvent(null);
      })
      .finally(() => {
        if (isMounted) setIsCheckingGoogleConflict(false);
      });

    return () => {
      isMounted = false;
    };
  }, [demoDate, demoTime, hasToken]);

  // Initialize Auth state listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setGoogleUser(user);
        setHasToken(Boolean(token));
        if (user && user.email && !email) {
          setEmail(user.email);
        }
        if (user && user.email && !demoEmail) {
          setDemoEmail(user.email);
        }
        if (user && user.displayName && !name) {
          setName(user.displayName);
        }
        if (user && user.displayName && !demoName) {
          setDemoName(user.displayName);
        }
      },
      () => {
        setGoogleUser(null);
        setHasToken(false);
      }
    );
    return () => {
      unsubscribe();
    };
  }, [email, demoEmail, name, demoName]);

  useEffect(() => {
    if (initialTopic) {
      setActiveTab('quote');
      setNotes(`Hi Ken, I would like to inquire about: ${initialTopic}`);
    }
  }, [initialTopic]);

  // Handle Google Sign-in flow
  const handleGoogleConnect = async () => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setGoogleUser(result.user);
        setHasToken(true);
        if (result.user.email) {
          if (!demoEmail) setDemoEmail(result.user.email);
          if (!email) setEmail(result.user.email);
        }
        if (result.user.displayName) {
          if (!demoName) setDemoName(result.user.displayName);
          if (!name) setName(result.user.displayName);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to connect Google account.';
      setAuthError(msg);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleGoogleDisconnect = async () => {
    await logout();
    setGoogleUser(null);
    setHasToken(false);
    setGoogleConflictEvent(null);
  };

  // Submit quote form
  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingQuote(true);
    setAuthError(null);

    const newInq: ContactInquiry = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      businessName,
      phone,
      email,
      category,
      monthlyOrders,
      notes: notes || 'Interested in Nuricha TikTok to WhatsApp bot deployment.',
      submittedAt: new Date().toLocaleString(),
    };

    const updated = [newInq, ...savedInquiries];
    setSavedInquiries(updated);
    try {
      localStorage.setItem('nuricha_inquiries', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }

    // Attempt to notify via Gmail if connected
    let gmailSuccess = false;
    const token = await getAccessToken();
    if (token) {
      try {
        await sendGmailInquiryNotification(newInq);
        gmailSuccess = true;
      } catch (err) {
        console.warn('Gmail inquiry notification error:', err);
      }
    }

    setQuoteGmailSent(gmailSuccess);
    setSubmittedInquiry(newInq);
    setIsSubmittingQuote(false);
  };

  // Pre-validate demo submission and check for collisions
  const handleDemoSubmitClick = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    if (!demoName.trim() || !demoPhone.trim()) {
      setBookingError('Please enter your name and WhatsApp number.');
      return;
    }

    // Collision check guard
    if (isSlotCollided) {
      setBookingError(
        `Collision Warning: ${demoTime} on ${demoDate} is already reserved. Please select another slot.`
      );
      return;
    }

    // Check if Google is authenticated with access token
    if (googleUser && hasToken) {
      setShowCalendarConfirmModal(true);
    } else {
      setShowConnectGoogleModal(true);
    }
  };

  // Proceed with confirmed Google Calendar event and Gmail send
  const executeGoogleScheduling = async () => {
    setShowCalendarConfirmModal(false);
    setIsScheduling(true);
    setBookingError(null);

    const newDemo: DemoBooking = {
      id: `DEMO-${Date.now()}`,
      name: demoName,
      email: demoEmail,
      phone: demoPhone,
      date: demoDate,
      timeSlot: demoTime,
      channel: demoChannel,
    };

    try {
      // 1. Create Google Calendar Event
      const calendarEvent = await createGoogleCalendarWalkthrough({
        name: demoName,
        email: demoEmail,
        phone: demoPhone,
        date: demoDate,
        timeSlot: demoTime,
        channel: demoChannel,
        hostEmail: DEFAULT_CONTACT_INFO.email,
        whatsappContact: whatsappNumber,
        callContact: callNumber,
      });
      setCreatedCalendarEvent(calendarEvent);

      // 2. Send Gmail confirmation email
      try {
        await sendGmailWalkthroughConfirmation(
          {
            name: demoName,
            email: demoEmail,
            phone: demoPhone,
            date: demoDate,
            timeSlot: demoTime,
            channel: demoChannel,
            hostEmail: DEFAULT_CONTACT_INFO.email,
            whatsappContact: whatsappNumber,
            callContact: callNumber,
          },
          calendarEvent
        );
        setDemoGmailSent(true);
      } catch (gmailErr: unknown) {
        console.warn('Gmail sending warning:', gmailErr);
        setDemoGmailSent(false);
      }

      // 3. Register booking in central list to immediately block collision
      const updatedList = [newDemo, ...bookedDemosList];
      setBookedDemosList(updatedList);
      try {
        localStorage.setItem('nuricha_booked_demos', JSON.stringify(updatedList));
      } catch (err) {
        console.error(err);
      }

      setBookedDemo(newDemo);
    } catch (err: unknown) {
      console.error('Error scheduling in Google Calendar:', err);
      const msg = err instanceof Error ? err.message : 'Could not schedule in Google Calendar.';
      setBookingError(msg);
    } finally {
      setIsScheduling(false);
    }
  };

  // Continue without Google (generate local .ics invite & prevent future collisions)
  const executeOfflineScheduling = () => {
    setShowConnectGoogleModal(false);
    const newDemo: DemoBooking = {
      id: `DEMO-${Date.now()}`,
      name: demoName,
      email: demoEmail,
      phone: demoPhone,
      date: demoDate,
      timeSlot: demoTime,
      channel: demoChannel,
    };

    // Register booking in central list to prevent double booking
    const updatedList = [newDemo, ...bookedDemosList];
    setBookedDemosList(updatedList);
    try {
      localStorage.setItem('nuricha_booked_demos', JSON.stringify(updatedList));
    } catch (err) {
      console.error(err);
    }

    setCreatedCalendarEvent(null);
    setDemoGmailSent(false);
    setBookedDemo(newDemo);
  };

  // Save custom numbers
  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateWhatsappNumber) onUpdateWhatsappNumber(tempWhatsapp);
    if (onUpdateCallNumber) onUpdateCallNumber(tempCall);
    setIsEditingPhone(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Generate .ics calendar invite as fallback or backup
  const downloadCalendarInvite = () => {
    if (!bookedDemo) return;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Nuricha//Consultation//EN
BEGIN:VEVENT
SUMMARY:Nuricha TikTok to WhatsApp Demo with Ken Vilgax
DESCRIPTION:Live 15-minute consultation to review WhatsApp bot flow and Merchant Dashboard for ${bookedDemo.name}.
LOCATION:${bookedDemo.channel} (WhatsApp: ${whatsappNumber} | Call: ${callNumber})
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Nuricha_Demo_${bookedDemo.name.replace(/\s+/g, '_')}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="py-20 dark:bg-slate-950 bg-white border-b dark:border-slate-800 border-slate-200 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dark:bg-teal-950/80 dark:border-teal-500/30 dark:text-teal-300 bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Conflict-Free Scheduling · Google Calendar & Gmail</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            Request Custom Quote & Book 15-Min Live Demo
          </h2>
          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base leading-relaxed">
            Schedule a live 1-on-1 walkthrough with Ken Vilgax. Real-time conflict detection prevents double booking and synchronizes automatically with Google Calendar & Gmail.
          </p>
        </div>

        {/* Google Workspace Account Link Banner */}
        <div className="max-w-4xl mx-auto mb-6 p-4 rounded-2xl border transition-all dark:bg-slate-900/80 bg-slate-50/90 dark:border-slate-800 border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-xs sm:text-sm">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs shrink-0">
              <Calendar className="w-5 h-5 text-emerald-600 dark:text-teal-400" />
            </div>
            <div>
              {googleUser ? (
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold dark:text-white text-slate-900">
                      Google Workspace Connected
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
                      Calendar & Gmail Active
                    </span>
                  </div>
                  <p className="dark:text-slate-400 text-slate-500 text-xs mt-0.5">
                    Logged in as <strong className="font-mono text-emerald-700 dark:text-teal-400">{googleUser.email}</strong>. Walkthroughs will be added to your Google Calendar.
                  </p>
                </div>
              ) : (
                <div>
                  <span className="font-bold dark:text-white text-slate-900 block">
                    Google Calendar & Gmail Automation
                  </span>
                  <p className="dark:text-slate-400 text-slate-500 text-xs mt-0.5">
                    Connect your Google account to automatically schedule walkthroughs and send email invitations.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {googleUser ? (
              <button
                type="button"
                onClick={handleGoogleDisconnect}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Disconnect</span>
              </button>
            ) : (
              <GoogleSignInButton
                onClick={handleGoogleConnect}
                isLoading={isSigningIn}
                label="Connect Google"
              />
            )}
          </div>
        </div>

        {authError && (
          <div className="max-w-4xl mx-auto mb-6 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{authError}</span>
          </div>
        )}

        {/* Contact Modes: Tabs (Quote Form, Book Demo, Active Schedule, Inquiries) */}
        <div id="quote-form" className="max-w-4xl mx-auto rounded-2xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200/90 overflow-hidden shadow-xl dark:shadow-2xl mb-12">
          
          {/* Tab Navigation */}
          <div className="px-4 sm:px-6 pt-5 pb-3 border-b dark:border-slate-800 border-slate-200 flex flex-wrap items-center gap-2 dark:bg-slate-950/40 bg-slate-50/70">
            <button
              onClick={() => setActiveTab('quote')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'quote'
                  ? 'bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 shadow-md'
                  : 'dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Request Custom Quote</span>
            </button>
            <button
              onClick={() => setActiveTab('demo')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'demo'
                  ? 'bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 shadow-md'
                  : 'dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Book 15-Min Live Demo</span>
              {googleUser && (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              )}
            </button>
            {savedInquiries.length > 0 && (
              <button
                onClick={() => setActiveTab('inbox')}
                className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
                  activeTab === 'inbox'
                    ? 'bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 shadow-md'
                    : 'dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                Inquiries Inbox ({savedInquiries.length})
              </button>
            )}
          </div>

          <div className="p-6 sm:p-8">
            
            {/* TAB 1: REQUEST QUOTE */}
            {activeTab === 'quote' && (
              <div>
                {submittedInquiry ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold dark:text-white text-slate-900 font-heading">
                        Deployment Inquiry Submitted!
                      </h4>
                      <p className="text-xs dark:text-slate-400 text-slate-600 max-w-md mx-auto">
                        Inquiry <strong className="font-mono text-emerald-600 dark:text-teal-400">#{submittedInquiry.id}</strong> has been logged. Ken Vilgax will prepare your store proposal and respond via WhatsApp or phone.
                      </p>
                      {quoteGmailSent && (
                        <p className="text-xs text-emerald-600 dark:text-teal-400 font-medium">
                          ✓ Notification copy delivered via Gmail to Ken Vilgax ({DEFAULT_CONTACT_INFO.email}).
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                          `Hi Ken Vilgax! I just submitted inquiry #${submittedInquiry.id} for ${submittedInquiry.businessName} on the Nuricha website. Looking forward to discussing deployment.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 fill-white" />
                        <span>Chat Now with Inquiry #{submittedInquiry.id}</span>
                      </a>
                      <button
                        onClick={() => {
                          setSubmittedInquiry(null);
                          setName('');
                          setBusinessName('');
                          setPhone('');
                          setEmail('');
                          setNotes('');
                        }}
                        className="px-4 py-2.5 rounded-xl dark:bg-slate-800 dark:text-slate-300 bg-slate-200 text-slate-700 text-xs font-medium hover:opacity-90 cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-5">
                    <div className="flex items-center justify-between pb-2 border-b dark:border-slate-800 border-slate-200">
                      <div>
                        <h3 className="text-base font-bold dark:text-white text-slate-900 font-heading">
                          Request a Customized Deployment Proposal
                        </h3>
                        <p className="text-xs dark:text-slate-400 text-slate-600 mt-0.5">
                          Tell us about your TikTok shop or social business. We'll design a customized bot & Google Sheets setup.
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full dark:bg-teal-950 dark:text-teal-300 dark:border-teal-800 border bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        Fast 2-4 Hr Turnaround
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Your Full Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <UserIcon className="w-4 h-4 absolute left-3.5 top-3 dark:text-slate-500 text-slate-400" />
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Sarah Mwangi"
                            className="w-full pl-10 pr-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Business / TikTok Store Name <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <Building className="w-4 h-4 absolute left-3.5 top-3 dark:text-slate-500 text-slate-400" />
                          <input
                            type="text"
                            required
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            placeholder="e.g. Nairobi Glam Boutique"
                            className="w-full pl-10 pr-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          WhatsApp Phone Number <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                          <MessageSquare className="w-4 h-4 absolute left-3.5 top-3 dark:text-slate-500 text-slate-400" />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. 0712 345 678"
                            className="w-full pl-10 pr-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 absolute left-3.5 top-3 dark:text-slate-500 text-slate-400" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. orders@store.co.ke"
                            className="w-full pl-10 pr-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Product Category
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs cursor-pointer"
                        >
                          <option>Furniture & Home Decor</option>
                          <option>Fashion & Apparel</option>
                          <option>Electronics & Gadgets</option>
                          <option>Beauty & Cosmetics</option>
                          <option>Food, Bakery & Grocery</option>
                          <option>Hardware & Building Supplies</option>
                          <option>Other / Multi-category</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Current Monthly Order Volume
                        </label>
                        <select
                          value={monthlyOrders}
                          onChange={(e) => setMonthlyOrders(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs cursor-pointer"
                        >
                          <option>1 - 20 orders/month (Just starting)</option>
                          <option>20 - 100 orders/month (Growing fast)</option>
                          <option>100 - 300 orders/month (High volume)</option>
                          <option>300+ orders/month (Enterprise)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                        Specific Questions or Requirements
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us about how you currently handle TikTok orders, delivery partners, M-Pesa till setup..."
                        className="w-full p-3 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="text-[11px] dark:text-slate-400 text-slate-500 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>No upfront commitment · Complete custom proposal in 24 hours</span>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmittingQuote}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-slate-950 font-bold text-xs cursor-pointer transition-colors shadow-md active:scale-95 disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmittingQuote ? 'Submitting Inquiry...' : 'Submit Proposal Request'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* TAB 2: BOOK 15-MIN DEMO */}
            {activeTab === 'demo' && (
              <div>
                {bookedDemo ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 bg-teal-500/20 text-teal-600 dark:text-teal-400 rounded-full flex items-center justify-center mx-auto border border-teal-500/40">
                      <Calendar className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-teal-950/80 text-emerald-800 dark:text-teal-300 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Walkthrough Confirmed</span>
                      </div>
                      <h4 className="text-xl font-bold dark:text-white text-slate-900 font-heading">
                        15-Minute Live Interactive Walkthrough Scheduled!
                      </h4>
                      <p className="text-xs dark:text-slate-300 text-slate-600 max-w-lg mx-auto leading-relaxed">
                        Your session with <strong className="dark:text-white text-slate-900">Ken Vilgax</strong> is booked for <strong className="dark:text-teal-400 text-emerald-700">{bookedDemo.date} at {bookedDemo.timeSlot}</strong> via <strong className="dark:text-white text-slate-900">{bookedDemo.channel}</strong>.
                      </p>

                      {/* Google Workspace confirmation banner */}
                      {createdCalendarEvent && (
                        <div className="max-w-md mx-auto p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-xs text-left space-y-1.5">
                          <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Successfully Added to Google Calendar</span>
                          </div>
                          <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                            Event: <strong>{createdCalendarEvent.summary}</strong>
                          </p>
                          {demoGmailSent && (
                            <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                              ✓ Confirmation email with meeting details sent via Gmail to {bookedDemo.email || 'your email'} and Ken Vilgax ({DEFAULT_CONTACT_INFO.email}).
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                      {createdCalendarEvent?.htmlLink ? (
                        <a
                          href={createdCalendarEvent.htmlLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Open in Google Calendar</span>
                        </a>
                      ) : null}

                      <button
                        onClick={downloadCalendarInvite}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download .ics Calendar File</span>
                      </button>

                      <a
                        href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                          `Hi Ken Vilgax! I just confirmed my 15-minute live demo for ${bookedDemo.name} on ${bookedDemo.date} at ${bookedDemo.timeSlot} via ${bookedDemo.channel}. Looking forward to the walkthrough!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-teal-50 dark:bg-slate-800 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-900 text-xs font-medium flex items-center gap-2 hover:opacity-90"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Confirm on WhatsApp</span>
                      </a>

                      <button
                        onClick={() => {
                          setBookedDemo(null);
                          setCreatedCalendarEvent(null);
                        }}
                        className="px-4 py-2.5 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white text-xs font-medium cursor-pointer"
                      >
                        Book Another Session
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmitClick} className="space-y-5">
                    <div className="flex items-center justify-between pb-2 border-b dark:border-slate-800 border-slate-200">
                      <div>
                        <h3 className="text-base font-bold dark:text-white text-slate-900 font-heading">
                          Book a 15-Minute Live Interactive Walkthrough
                        </h3>
                        <p className="text-xs dark:text-slate-400 text-slate-600 mt-0.5">
                          Ken Vilgax will demonstrate how the WhatsApp bot automates responses and synchronizes with your orders sheet in real time.
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full dark:bg-teal-950 dark:text-teal-300 dark:border-teal-800 border bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        1-on-1 Walkthrough
                      </span>
                    </div>

                    {bookingError && (
                      <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{bookingError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Your Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={demoName}
                          onChange={(e) => setDemoName(e.target.value)}
                          placeholder="e.g. Brian Ochieng"
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          WhatsApp Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={demoPhone}
                          onChange={(e) => setDemoPhone(e.target.value)}
                          placeholder="0722 000 000"
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={demoEmail}
                          onChange={(e) => setDemoEmail(e.target.value)}
                          placeholder="brian@gmail.com"
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Preferred Date */}
                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={demoDate}
                          onChange={(e) => setDemoDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs cursor-pointer font-mono"
                        />
                      </div>

                      {/* Preferred Time Slot with Collision Detection indicator */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700">
                            Preferred Time (EAT)
                          </label>
                          {isCheckingGoogleConflict && (
                            <span className="text-[10px] text-emerald-600 dark:text-teal-400 animate-pulse">
                              Checking calendar...
                            </span>
                          )}
                        </div>
                        <select
                          value={demoTime}
                          onChange={(e) => setDemoTime(e.target.value)}
                          className={`w-full px-3.5 py-2.5 text-xs rounded-xl outline-none transition-colors shadow-2xs cursor-pointer ${
                            isSlotCollided
                              ? 'border-amber-500 dark:border-amber-500 dark:bg-amber-950/30 bg-amber-50 text-amber-900 dark:text-amber-200'
                              : 'dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 focus:border-emerald-500'
                          }`}
                        >
                          {DEMO_TIME_SLOTS.map((slot) => {
                            const isReserved = bookedDemosList.some(
                              (b) => b.date === demoDate && b.timeSlot === slot
                            );
                            return (
                              <option
                                key={slot}
                                value={slot}
                                disabled={isReserved}
                                className={
                                  isReserved
                                    ? 'text-slate-400 bg-slate-100 dark:bg-slate-800'
                                    : ''
                                }
                              >
                                {slot} {isReserved ? '— ✕ Reserved (Collides)' : '— ✓ Available'}
                              </option>
                            );
                          })}
                        </select>
                      </div>

                      {/* Session Format */}
                      <div>
                        <label className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                          Session Format
                        </label>
                        <select
                          value={demoChannel}
                          onChange={(e) => setDemoChannel(e.target.value as any)}
                          className="w-full px-3.5 py-2.5 text-xs dark:bg-slate-950 dark:text-white bg-slate-50 text-slate-900 border dark:border-slate-800 border-slate-300 rounded-xl outline-none focus:border-emerald-500 transition-colors shadow-2xs cursor-pointer"
                        >
                          <option value="WhatsApp Call">WhatsApp Video / Audio</option>
                          <option value="Google Meet">Google Meet (Screen Share)</option>
                          <option value="Phone Call">Direct Phone Call</option>
                        </select>
                      </div>
                    </div>

                    {/* COLLISION AVOIDANCE ALERT & ALTERNATIVE SLOTS */}
                    {isSlotCollided ? (
                      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 text-xs space-y-2.5">
                        <div className="flex items-center gap-2 font-bold">
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                          <span>Meeting Collision Detected: {demoTime} on {demoDate} is already reserved</span>
                        </div>
                        <p className="text-[11px] opacity-90 leading-relaxed">
                          {hasLocalConflict
                            ? `Ken Vilgax already has a confirmed walkthrough session with another merchant (${localConflictBooking?.name}) at this time. Overlapping meetings are prevented.`
                            : `Ken Vilgax has an existing appointment on Google Calendar ("${googleConflictEvent}") during this time.`}
                        </p>

                        {/* Instant Alternative Slot Switcher */}
                        {openSlotsForDate.length > 0 && (
                          <div className="pt-1 flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-bold uppercase text-amber-800 dark:text-amber-300">
                              Choose Open Slot:
                            </span>
                            {openSlotsForDate.slice(0, 4).map((altSlot) => (
                              <button
                                key={altSlot}
                                type="button"
                                onClick={() => setDemoTime(altSlot)}
                                className="px-2.5 py-1 rounded-lg bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 text-[11px] font-bold hover:opacity-90 transition-all cursor-pointer shadow-xs active:scale-95"
                              >
                                ⚡ Switch to {altSlot}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0" />
                          <span>
                            Slot <strong>{demoTime}</strong> on <strong>{demoDate}</strong> is open and confirmed collision-free.
                          </span>
                        </div>
                        <span className="text-[10px] font-semibold text-emerald-700 dark:text-teal-300 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-full shrink-0">
                          {openSlotsForDate.length} slots open today
                        </span>
                      </div>
                    )}

                    {/* Google Calendar & Gmail Sync Info Pill */}
                    <div className="p-3.5 rounded-xl border border-dashed dark:border-slate-800 border-slate-200 dark:bg-slate-950/50 bg-slate-50/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 dark:text-slate-300 text-slate-600">
                        <Calendar className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>
                          {googleUser
                            ? `Automatic sync enabled: event will be added to your Google Calendar (${googleUser.email}) and confirmed via Gmail.`
                            : 'Google Calendar sync ready: connect your account to automatically generate calendar events & email invites.'}
                        </span>
                      </div>
                      {!googleUser && (
                        <button
                          type="button"
                          onClick={handleGoogleConnect}
                          disabled={isSigningIn}
                          className="text-emerald-700 dark:text-teal-400 font-bold hover:underline shrink-0 cursor-pointer"
                        >
                          {isSigningIn ? 'Connecting...' : 'Connect Google Now'}
                        </button>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <span className="text-[11px] dark:text-slate-400 text-slate-500">
                        15-minute live screen walkthrough of TikTok bot routing and Google Sheets sync.
                      </span>

                      <button
                        type="submit"
                        disabled={isScheduling || isSlotCollided}
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs transition-colors shadow-md ${
                          isSlotCollided
                            ? 'bg-amber-600 text-white opacity-80 cursor-not-allowed'
                            : 'bg-emerald-600 hover:bg-emerald-500 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-slate-950 cursor-pointer'
                        } disabled:opacity-60`}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {isScheduling
                            ? 'Scheduling...'
                            : isSlotCollided
                            ? 'Collision: Pick an Open Slot'
                            : 'Confirm Walkthrough Session'}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* TAB 3: SAVED INQUIRIES INBOX */}
            {activeTab === 'inbox' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b dark:border-slate-800 border-slate-200">
                  <span className="text-xs dark:text-slate-400 text-slate-500">
                    Saved inquiries submitted during this session:
                  </span>
                  <button
                    onClick={() => {
                      localStorage.removeItem('nuricha_inquiries');
                      setSavedInquiries([]);
                      setActiveTab('quote');
                    }}
                    className="text-[11px] text-rose-600 dark:text-red-400 hover:underline cursor-pointer"
                  >
                    Clear History
                  </button>
                </div>

                <div className="space-y-3">
                  {savedInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-4 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 text-xs space-y-2 shadow-2xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold dark:text-teal-400 text-emerald-800">{inq.id} · {inq.businessName}</span>
                        <span className="text-[11px] dark:text-slate-500 text-slate-400">{inq.submittedAt}</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] dark:text-slate-300 text-slate-700">
                        <div>
                          <span className="dark:text-slate-500 text-slate-400 block">Contact:</span>
                          <span>{inq.name}</span>
                        </div>
                        <div>
                          <span className="dark:text-slate-500 text-slate-400 block">Phone:</span>
                          <span className="font-mono dark:text-teal-300 text-emerald-700 font-semibold">{inq.phone}</span>
                        </div>
                        <div>
                          <span className="dark:text-slate-500 text-slate-400 block">Category:</span>
                          <span>{inq.category}</span>
                        </div>
                        <div>
                          <span className="dark:text-slate-500 text-slate-400 block">Volume:</span>
                          <span>{inq.monthlyOrders}</span>
                        </div>
                      </div>
                      {inq.notes && (
                        <p className="dark:text-slate-400 text-slate-600 text-[11px] dark:bg-slate-900 bg-white border border-slate-200 dark:border-slate-800 p-2 rounded-lg">
                          "{inq.notes}"
                        </p>
                      )}
                      <div className="pt-2 flex justify-end">
                        <a
                          href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                            `Regarding inquiry ${inq.id} for ${inq.businessName} (${inq.name}): ${inq.notes}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] dark:text-emerald-400 text-emerald-700 hover:underline font-semibold flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Chat on WhatsApp about this inquiry</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Direct Channels Divider & Secondary Options - HIDDEN */}
        {/* <div className="max-w-4xl mx-auto pt-6 border-t dark:border-slate-800 border-slate-200">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider dark:text-slate-400 text-slate-500">
                Direct Channels (24/7)
              </span>
              <p className="text-xs dark:text-slate-400 text-slate-600">
                Need immediate answers? Ken Vilgax is on call for WhatsApp chats and phone calls.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl dark:bg-slate-900 bg-slate-50 border dark:border-teal-800/40 border-slate-200/90 space-y-4 hover:border-emerald-500/60 transition-all shadow-md shadow-slate-200/40 dark:shadow-lg flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl dark:bg-emerald-500/10 dark:border-emerald-500/20 bg-emerald-100 border border-emerald-300 flex items-center justify-center dark:text-emerald-400 text-emerald-700">
                  <MessageSquare className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h3 className="text-base font-bold dark:text-white text-slate-900 font-heading">WhatsApp Direct (24/7)</h3>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-1 leading-relaxed">
                    Fastest response. Chat directly with Ken Vilgax about your store setup and TikTok integration.
                  </p>
                </div>
                <div className="font-mono text-sm font-semibold dark:text-emerald-400 text-emerald-700">
                  {whatsappNumber}
                </div>
              </div>

              <div className="pt-3 border-t dark:border-slate-800/80 border-slate-200 flex items-center justify-between">
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                    'Hello Ken Vilgax! I am contacting you from the Nuricha website to discuss setting up WhatsApp order automation.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <span>Start WhatsApp Chat</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl dark:bg-slate-900 bg-slate-50 border dark:border-slate-800 border-slate-200/90 space-y-4 hover:border-teal-500/60 transition-all shadow-md shadow-slate-200/40 dark:shadow-lg flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl dark:bg-teal-500/10 dark:border-teal-500/20 bg-teal-100 border border-teal-300 flex items-center justify-center dark:text-teal-400 text-teal-800">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full dark:bg-emerald-950/80 dark:border-emerald-500/40 dark:text-emerald-300 bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10px] font-bold">
                    On Call 24/7
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold dark:text-white text-slate-900 font-heading">Direct Phone Call</h3>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-1 leading-relaxed">
                    On call day and night for orders, urgent inquiries, and merchant support.
                  </p>
                </div>
                <div className="font-mono text-sm font-semibold dark:text-teal-300 text-teal-800">
                  {callNumber}
                </div>
              </div>

              <div className="pt-3 border-t dark:border-slate-800/80 border-slate-200 flex items-center gap-2">
                <a
                  href={`tel:${cleanCall}`}
                  className="flex-1 py-2.5 px-3 rounded-xl dark:bg-teal-400 dark:hover:bg-teal-300 dark:text-slate-950 bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold text-center transition-colors shadow-sm"
                >
                  Call Now (24/7)
                </a>
                <button
                  onClick={() => setIsEditingPhone(true)}
                  title="Change numbers"
                  className="p-2.5 rounded-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-400 dark:hover:text-white bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
                >
                  <Settings2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl dark:bg-slate-900 bg-slate-50 border dark:border-slate-800 border-slate-200/90 space-y-4 hover:border-teal-500/60 transition-all shadow-md shadow-slate-200/40 dark:shadow-lg flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl dark:bg-sky-500/10 dark:border-sky-500/20 bg-sky-100 border border-sky-300 flex items-center justify-center dark:text-sky-400 text-sky-800">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold dark:text-white text-slate-900 font-heading">Official Email</h3>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-1 leading-relaxed">
                    For formal RFPs, retail store partnerships, and enterprise multi-branch deployments.
                  </p>
                </div>
                <div className="font-mono text-sm font-semibold dark:text-sky-300 text-sky-800 truncate">
                  {DEFAULT_CONTACT_INFO.email}
                </div>
              </div>

              <div className="pt-3 border-t dark:border-slate-800/80 border-slate-200 flex items-center gap-2">
                <a
                  href={`mailto:${DEFAULT_CONTACT_INFO.email}?subject=Nuricha%20Commerce%20Automation%20Inquiry&body=Hi%20Ken,%0D%0A%0D%0AI%20am%20interested%20in%20setting%20up%20Nuricha%20for%20my%20business.%0D%0A%0D%0ABusiness%20Name:%20%0D%0APhone/WhatsApp:%20%0D%0AMonthly%20Orders:%20%0D%0A`}
                  className="flex-1 py-2.5 px-3 rounded-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold text-center transition-colors"
                >
                  Send Email
                </a>
                <button
                  onClick={() => handleCopy(DEFAULT_CONTACT_INFO.email)}
                  title="Copy Email Address"
                  className="p-2.5 rounded-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-400 dark:hover:text-white bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors"
                >
                  {copiedText ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

          </div>
        </div> */}
      </div>

      {/* MODAL 1: Explicit Confirmation Dialog Before Mutating Google Workspace Data */}
      {showCalendarConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border dark:border-slate-800 border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-teal-950/80 text-emerald-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold dark:text-white text-slate-900">
                  Confirm Google Calendar & Gmail Scheduling
                </h3>
                <p className="text-xs dark:text-slate-400 text-slate-500">
                  Collision Check: <span className="text-emerald-600 dark:text-teal-400 font-bold">Passed (Zero Conflicts)</span>
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 text-xs space-y-2">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="dark:text-white text-slate-900">Add to Google Calendar:</strong>
                  <p className="dark:text-slate-300 text-slate-600">
                    "Nuricha 1-on-1 Walkthrough: {demoName} & Ken Vilgax" on <strong>{demoDate} at {demoTime}</strong> (EAT).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="dark:text-white text-slate-900">Send Confirmation via Gmail:</strong>
                  <p className="dark:text-slate-300 text-slate-600">
                    Invitation email will be sent to <strong>{demoEmail || 'your email'}</strong> and host Ken Vilgax (sales@nuricha.com).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Video className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="dark:text-white text-slate-900">Session Format:</strong>
                  <p className="dark:text-slate-300 text-slate-600">{demoChannel}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCalendarConfirmModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Cancel / Edit
              </button>
              <button
                type="button"
                onClick={executeGoogleScheduling}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 dark:bg-teal-400 dark:hover:bg-teal-300 text-white dark:text-slate-950 text-xs font-bold shadow-md transition-colors cursor-pointer"
              >
                Confirm & Schedule in Calendar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Prompt to Connect Google or Continue Offline */}
      {showConnectGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border dark:border-slate-800 border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-teal-950/80 text-emerald-700 dark:text-teal-400 flex items-center justify-center mx-auto">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold dark:text-white text-slate-900">
                Choose Scheduling Method
              </h3>
              <p className="text-xs dark:text-slate-400 text-slate-500 leading-relaxed">
                Slot <strong className="text-emerald-700 dark:text-teal-400">{demoTime} on {demoDate}</strong> is verified free! Select how you want to receive your confirmation:
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-xl border border-emerald-300 dark:border-teal-800 bg-emerald-50/50 dark:bg-teal-950/20 text-xs space-y-2.5">
                <div className="font-bold text-emerald-800 dark:text-teal-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Recommended: Sync with Google Calendar & Gmail</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  Automatically places the 15-minute walkthrough onto your Google Calendar and sends invitations to Ken Vilgax.
                </p>
                <div className="pt-1">
                  <GoogleSignInButton
                    onClick={async () => {
                      setIsSigningIn(true);
                      try {
                        const result = await googleSignIn();
                        if (result) {
                          setGoogleUser(result.user);
                          setHasToken(true);
                          setShowConnectGoogleModal(false);
                          setShowCalendarConfirmModal(true);
                        }
                      } catch (err: unknown) {
                        const msg = err instanceof Error ? err.message : 'Google sign-in error';
                        setAuthError(msg);
                      } finally {
                        setIsSigningIn(false);
                      }
                    }}
                    isLoading={isSigningIn}
                    label="Sign in & Sync with Google Calendar"
                    className="w-full"
                  />
                </div>
              </div>

              <div className="text-center">
                <span className="text-[11px] text-slate-400 dark:text-slate-500 uppercase font-semibold">Or</span>
              </div>

              <button
                type="button"
                onClick={executeOfflineScheduling}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-center"
              >
                Schedule without Google (Download .ics invite)
              </button>
            </div>

            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={() => setShowConnectGoogleModal(false)}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                Back to form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change Phone Numbers Modal */}
      {isEditingPhone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 border dark:border-slate-800 border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold dark:text-white text-slate-900">
              Customize Contact Phone Numbers
            </h3>
            <form onSubmit={handleSavePhone} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300 text-slate-700">
                  WhatsApp Contact Number
                </label>
                <input
                  type="text"
                  value={tempWhatsapp}
                  onChange={(e) => setTempWhatsapp(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-950 bg-slate-50 font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 dark:text-slate-300 text-slate-700">
                  Direct Phone Call Number
                </label>
                <input
                  type="text"
                  value={tempCall}
                  onChange={(e) => setTempCall(e.target.value)}
                  className="w-full p-2.5 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-950 bg-slate-50 font-mono"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditingPhone(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
