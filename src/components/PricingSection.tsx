import React, { useState } from 'react';
import { 
  Check, Sparkles, MessageSquare, Calendar, Smartphone, 
  ShieldCheck, X, CheckCircle2, RefreshCw, User, Mail, Building2, Store
} from 'lucide-react';
import { mpesaService } from '../services/mpesaService';

interface PricingSectionProps {
  onSelectPlan: (plan: string, billing: 'monthly' | 'yearly') => void;
  onBookDemo: () => void;
  whatsappNumber?: string;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  onBookDemo,
  whatsappNumber = '0722830744',
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  // Interactive M-Pesa Checkout Drawer / Modal
  const [showMpesaModal, setShowMpesaModal] = useState<boolean>(false);
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<'Starter' | 'Business'>('Business');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  const [stkStatus, setStkStatus] = useState<'idle' | 'sending' | 'prompted' | 'success' | 'error'>('idle');
  const [checkoutRequestId, setCheckoutRequestId] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const cleanWhatsapp = whatsappNumber.replace(/[^0-9]/g, '');

  const starterPrice = billingCycle === 'monthly' ? 'KES 2,500' : 'KES 25,000';
  const starterPeriod = billingCycle === 'monthly' ? '/month' : '/year';
  const starterSavings = billingCycle === 'yearly' ? 'Save KES 5,000 (2 months free)' : null;
  const starterAmountKes = billingCycle === 'monthly' ? 2500 : 25000;

  const businessPrice = billingCycle === 'monthly' ? 'KES 6,500' : 'KES 65,000';
  const businessPeriod = billingCycle === 'monthly' ? '/month' : '/year';
  const businessSavings = billingCycle === 'yearly' ? 'Save KES 13,000 (2 months free)' : null;
  const businessAmountKes = billingCycle === 'monthly' ? 6500 : 65000;

  const currentModalPrice = selectedPlanForPayment === 'Starter' ? starterPrice : businessPrice;
  const currentModalPeriod = selectedPlanForPayment === 'Starter' ? starterPeriod : businessPeriod;
  const currentModalAmount = selectedPlanForPayment === 'Starter' ? starterAmountKes : businessAmountKes;

  const handleOpenMpesaModal = (plan: 'Starter' | 'Business') => {
    setSelectedPlanForPayment(plan);
    setCustomerName('');
    setCustomerEmail('');
    setCustomerPhone('');
    setBusinessName('');
    setStkStatus('idle');
    setCheckoutRequestId('');
    setErrorMessage('');
    setShowMpesaModal(true);
  };

  const handleTriggerStkPush = async () => {
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !businessName.trim()) return;
    
    setStkStatus('sending');
    setErrorMessage('');

    const paymentResponse = await mpesaService.initiatePayment({
      phoneNumber: customerPhone,
      amount: currentModalAmount,
      plan: selectedPlanForPayment,
      billing: billingCycle,
      customerName: customerName,
      customerEmail: customerEmail,
      businessName: businessName,
    });

    if (paymentResponse.success && paymentResponse.data?.CheckoutRequestID) {
      setCheckoutRequestId(paymentResponse.data.CheckoutRequestID);
      setStkStatus('prompted');
    } else {
      setStkStatus('error');
      setErrorMessage(paymentResponse.message || 'Failed to initiate payment');
    }
  };

  const handleApproveStkSimulated = () => {
    // In production, this would verify the payment with the backend
    // For now, we simulate the success
    setStkStatus('success');
    onSelectPlan(selectedPlanForPayment, billingCycle);
  };

  return (
    <section id="pricing" className="py-20 dark:bg-slate-950 bg-white border-b dark:border-slate-800 border-slate-200 transition-colors duration-200 relative overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] dark:bg-teal-500/5 bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full dark:bg-teal-950/80 dark:border-teal-500/30 dark:text-teal-300 bg-emerald-100/90 border border-emerald-300 text-emerald-800 text-xs font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
            <span>Transparent Pricing · Lipa Na M-Pesa Integrated · Zero Hidden Fees</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold dark:text-white text-slate-900 tracking-tight font-heading">
            Simple pricing. Powerful WhatsApp automation.
          </h2>

          <p className="dark:text-slate-300 text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            Start small, grow with Nuricha, and upgrade when your business needs more.
          </p>

          {/* Billing Cycle Switcher (Monthly vs Yearly) */}
          <div className="pt-2 flex items-center justify-center">
            <div className="inline-flex items-center p-1.5 rounded-2xl dark:bg-slate-900 bg-slate-100 border dark:border-slate-800 border-slate-300/80 shadow-xs">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 shadow-sm'
                    : 'dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-emerald-600 dark:bg-teal-400 text-white dark:text-slate-950 shadow-sm'
                    : 'dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>Yearly Billing</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase">
                  2 Months Free
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          
          {/* PLAN 1: STARTER */}
          <div className="rounded-3xl dark:bg-slate-900/90 bg-slate-50/90 border dark:border-slate-800 border-slate-200 p-8 flex flex-col justify-between hover:border-slate-400 dark:hover:border-slate-700 transition-all shadow-md hover:shadow-lg relative group">
            <div className="space-y-6">
              
              {/* Plan Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold mb-3">
                    <span className="w-2 h-2 rounded-full bg-slate-500" />
                    <span>🟢 Starter</span>
                  </div>
                  <h3 className="text-2xl font-bold dark:text-white text-slate-900 font-heading">
                    Starter
                  </h3>
                  <p className="dark:text-slate-400 text-slate-600 text-xs sm:text-sm mt-1">
                    For small businesses getting started
                  </p>
                </div>
              </div>

              {/* Price Display */}
              <div className="pt-2 pb-4 border-b dark:border-slate-800 border-slate-200">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 font-heading">
                    {starterPrice}
                  </span>
                  <span className="text-xs sm:text-sm dark:text-slate-400 text-slate-500 font-medium">
                    {starterPeriod}
                  </span>
                </div>
                {starterSavings && (
                  <p className="text-xs text-emerald-600 dark:text-teal-400 font-semibold mt-1.5">
                    ✨ {starterSavings}
                  </p>
                )}
                <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-1">
                  KES 5 per additional conversation beyond monthly cap
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider dark:text-slate-400 text-slate-500 block">
                  What's included in Starter:
                </span>
                <ul className="space-y-2.5 text-xs sm:text-sm dark:text-slate-300 text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Up to <strong>500 conversations/month</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>KES 5 per additional conversation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>1 WhatsApp number</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>1 business</strong> store profile</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Automated customer replies</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Order collection & photo inquiries</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Catalog management</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Customer management directory</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Basic delivery tracking</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Basic sales analytics</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>Email support</span>
                  </li>
                  <li className="flex items-start gap-2.5 dark:text-slate-500 text-slate-400">
                    <X className="w-4 h-4 text-slate-400 dark:text-slate-600 shrink-0 mt-0.5" />
                    <span><em>Automated M-Pesa payments (Business only)</em></span>
                  </li>
                  <li className="flex items-start gap-2.5 dark:text-slate-500 text-slate-400">
                    <X className="w-4 h-4 text-slate-400 dark:text-slate-600 shrink-0 mt-0.5" />
                    <span><em>WhatsApp PDF tax invoices (Business only)</em></span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Card Action */}
            <div className="pt-6 mt-6 border-t dark:border-slate-800 border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() => handleOpenMpesaModal('Starter')}
                className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 dark:bg-slate-800 dark:hover:bg-slate-700 text-white dark:text-teal-300 font-bold text-xs sm:text-sm transition-all shadow-md active:scale-95 cursor-pointer text-center flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                <span>Pay via M-Pesa</span>
              </button>
            </div>
          </div>

          {/* PLAN 2: BUSINESS (MOST POPULAR - HAS M-PESA AUTOMATION) */}
          <div className="rounded-3xl dark:bg-gradient-to-b dark:from-teal-950/60 dark:via-slate-900 dark:to-slate-900 bg-gradient-to-b from-teal-50/90 via-white to-white border-2 dark:border-teal-400 border-teal-500 p-8 flex flex-col justify-between transition-all shadow-xl hover:shadow-2xl relative group">
            
            {/* Top Most Popular Ribbon */}
            <div className="absolute -top-3.5 right-6">
              <span className="px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-teal-400 text-slate-950 shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3 fill-slate-950" />
                <span>MOST POPULAR · HAS M-PESA</span>
              </span>
            </div>

            <div className="space-y-6">
              
              {/* Plan Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 dark:bg-teal-950/80 border border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300 text-xs font-bold mb-3">
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                    <span>🔵 Business</span>
                  </div>
                  <h3 className="text-2xl font-bold dark:text-white text-slate-900 font-heading">
                    Business
                  </h3>
                  <p className="dark:text-slate-400 text-slate-600 text-xs sm:text-sm mt-1">
                    For growing businesses · <strong>Has M-Pesa automated suite</strong>
                  </p>
                </div>

                {/* M-Pesa Badge */}
                <div className="px-2.5 py-1 rounded-xl bg-emerald-100 dark:bg-teal-950 border border-emerald-300 dark:border-teal-700 text-emerald-800 dark:text-teal-300 text-[11px] font-extrabold flex items-center gap-1 shadow-2xs">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-600 dark:text-teal-400" />
                  <span>Has M-Pesa</span>
                </div>
              </div>

              {/* Price Display */}
              <div className="pt-2 pb-4 border-b dark:border-slate-800 border-slate-200">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-extrabold dark:text-white text-slate-900 font-heading">
                    {businessPrice}
                  </span>
                  <span className="text-xs sm:text-sm dark:text-slate-400 text-slate-500 font-medium">
                    {businessPeriod}
                  </span>
                </div>
                {businessSavings && (
                  <p className="text-xs text-emerald-600 dark:text-teal-400 font-semibold mt-1.5">
                    ✨ {businessSavings}
                  </p>
                )}
                <p className="text-[11px] dark:text-slate-400 text-slate-500 mt-1">
                  KES 4 per additional conversation
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider dark:text-teal-400 text-teal-700 block">
                  Everything in Starter, plus:
                </span>
                <ul className="space-y-2.5 text-xs sm:text-sm dark:text-slate-300 text-slate-700">
                  <li className="flex items-start gap-2.5 dark:text-teal-300 text-teal-800 font-bold bg-teal-50/70 dark:bg-teal-950/40 p-1.5 rounded-lg border border-teal-200/80 dark:border-teal-800/60">
                    <Smartphone className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Lipa Na M-Pesa automated payments</strong> (STK Push)</span>
                  </li>
                  <li className="flex items-start gap-2.5 dark:text-teal-300 text-teal-800 font-semibold">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span><strong>Automated PDF tax invoices</strong> generated in WhatsApp</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Up to <strong>2,500 conversations/month</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>KES 4 per additional conversation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span><strong>Multiple WhatsApp workflows</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span><strong>Advanced order automation</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span><strong>Google Sheets/order integration</strong> (real-time sync)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Delivery notifications & tracking</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Customer follow-ups & reviews</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Advanced analytics</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Multiple staff accounts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                    <span>Higher usage limits</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Card Action */}
            <div className="pt-6 mt-6 border-t dark:border-slate-800 border-slate-200 space-y-3">
              <button
                type="button"
                onClick={() => handleOpenMpesaModal('Business')}
                className="w-full py-3.5 px-4 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs sm:text-sm transition-all shadow-md active:scale-95 cursor-pointer text-center flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" />
                <span>Pay via M-Pesa</span>
              </button>
            </div>
          </div>

        </div>

        {/* Annual Discount Banner & Terms Summary */}
        <div className="max-w-4xl mx-auto mb-12 p-4 rounded-2xl dark:bg-slate-900/60 bg-slate-100/80 border dark:border-slate-800 border-slate-200/90 text-center text-xs dark:text-slate-400 text-slate-600 space-y-1">
          <p className="font-semibold dark:text-slate-200 text-slate-800">
            Pay yearly and get 2 months free · Starter: KES 25,000/year · Business: KES 65,000/year
          </p>
          <p className="text-[11px]">
            All prices in KES, VAT inclusive. Payments accepted via M-Pesa STK Push.
          </p>
        </div>

        {/* "Need More? Talk to us" Enterprise Section (INCLUDES PAYBILL AND TILL) */}
        <div className="max-w-4xl mx-auto rounded-3xl dark:bg-gradient-to-r dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/40 bg-gradient-to-r from-slate-100 via-white to-emerald-50 border dark:border-slate-800 border-slate-200 p-8 sm:p-10 shadow-lg space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
                <Building2 className="w-3.5 h-3.5 text-teal-500" />
                <span>Need more? Talk to us</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold dark:text-white text-slate-900 font-heading">
                Custom Enterprise, Multi-Branch & M-Pesa Integration
              </h3>
              <p className="dark:text-slate-300 text-slate-600 text-xs sm:text-sm leading-relaxed">
                For larger businesses, multiple branches, high-volume messaging, custom integrations, or enterprise requirements, we'll build a tailored plan around your business.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
              <a
                href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                  'Hello Ken Vilgax! I need a custom enterprise WhatsApp automation plan with M-Pesa Paybill & Till integration for multiple branches.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Talk to us on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onBookDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 bg-white hover:bg-slate-50 border border-slate-300 dark:border-slate-700 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Demo</span>
              </button>
            </div>
          </div>

          {/* DEDICATED ENTERPRISE M-PESA PAYBILL & TILL CAPABILITIES */}
          <div className="pt-4 border-t dark:border-slate-800 border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider dark:text-teal-400 text-emerald-800 mb-3 flex items-center gap-2">
              <Smartphone className="w-4 h-4" />
              <span>Included in Enterprise Plans: Complete M-Pesa Paybill & Till Infrastructure</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Paybill */}
              <div className="p-3.5 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1.5">
                <div className="font-bold dark:text-white text-slate-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Custom M-Pesa Paybill</span>
                </div>
                <p className="dark:text-slate-300 text-slate-600 text-[11px] leading-relaxed">
                  Connect your business Paybill (e.g. 247247). Automatic Daraja C2B webhook instantly matches customer account numbers & order IDs.
                </p>
                <span className="inline-block text-[10px] font-semibold text-emerald-600 dark:text-teal-400">
                  ✓ Dynamic account generation per lead
                </span>
              </div>

              {/* Till */}
              <div className="p-3.5 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1.5">
                <div className="font-bold dark:text-white text-slate-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-teal-500" />
                  <span>Multi-Branch Buy Goods Tills</span>
                </div>
                <p className="dark:text-slate-300 text-slate-600 text-[11px] leading-relaxed">
                  Route orders to dedicated Till numbers by branch location (Westlands Till, CBD Till, Mombasa, Kisumu, Nakuru, Eldoret).
                </p>
                <span className="inline-block text-[10px] font-semibold text-emerald-600 dark:text-teal-400">
                  ✓ Multi-till branch routing in 1 bot
                </span>
              </div>

              {/* STK & Auto-Reconcile */}
              <div className="p-3.5 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-1.5">
                <div className="font-bold dark:text-white text-slate-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>STK Push & Auto-Reconciliation</span>
                </div>
                <p className="dark:text-slate-300 text-slate-600 text-[11px] leading-relaxed">
                  Trigger 1-tap Safaricom PIN push prompts inside WhatsApp. Paid orders update Google Sheets, ERP & QuickBooks without manual entry.
                </p>
                <span className="inline-block text-[10px] font-semibold text-emerald-600 dark:text-teal-400">
                  ✓ Real-time ledger accounting sync
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ============================================================== */}
      {/* INTERACTIVE M-PESA CHECKOUT MODAL / DRAWER                     */}
      {/* ============================================================== */}
      {showMpesaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl dark:bg-slate-900 bg-white border dark:border-slate-800 border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
            
            {/* Modal Header */}
            <div className="p-5 border-b dark:border-slate-800 border-slate-200 flex items-center justify-between dark:bg-slate-950/50 bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black shadow-md">
                  M
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-teal-400">
                    Lipa Na M-Pesa Checkout
                  </div>
                  <h3 className="text-base font-bold dark:text-white text-slate-900 font-heading">
                    {selectedPlanForPayment} Plan · {currentModalPrice}{currentModalPeriod}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowMpesaModal(false)}
                className="p-2 rounded-full dark:hover:bg-slate-800 hover:bg-slate-200 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs">
              
              {/* Plan Banner inside Checkout */}
              <div className="p-3 rounded-2xl dark:bg-slate-950 bg-teal-50/70 border dark:border-teal-800/80 border-teal-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-teal-700 dark:text-teal-300 uppercase tracking-wider block">
                    {selectedPlanForPayment === 'Business' ? '🔵 Business Tier · Exclusive Lipa Na M-Pesa Automation' : '🟢 Starter Tier · Basic WhatsApp Automation'}
                  </span>
                  <span className="text-sm font-extrabold dark:text-white text-slate-900">
                    {currentModalPrice} {currentModalPeriod}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-teal-500 text-slate-950 text-[10px] font-extrabold uppercase shadow-xs">
                  M-Pesa Enabled
                </span>
              </div>

              {/* Customer Information Form */}
              <div className="p-4 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-3">
                <div className="font-semibold dark:text-slate-300 text-slate-700 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Customer Information</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-medium dark:text-slate-400 text-slate-600 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. John Doe"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm dark:bg-slate-900 bg-white border dark:border-slate-700 border-slate-300 rounded-xl outline-none focus:border-emerald-500 dark:text-white text-slate-900 shadow-2xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium dark:text-slate-400 text-slate-600 mb-1">
                      Business Name / Store Name *
                    </label>
                    <div className="relative">
                      <Store className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. My Electronics Shop"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm dark:bg-slate-900 bg-white border dark:border-slate-700 border-slate-300 rounded-xl outline-none focus:border-emerald-500 dark:text-white text-slate-900 shadow-2xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium dark:text-slate-400 text-slate-600 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="e.g. john@example.com"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm dark:bg-slate-900 bg-white border dark:border-slate-700 border-slate-300 rounded-xl outline-none focus:border-emerald-500 dark:text-white text-slate-900 shadow-2xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium dark:text-slate-400 text-slate-600 mb-1">
                      M-Pesa Phone Number *
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="e.g. 0712 345 678"
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm font-mono dark:bg-slate-900 bg-white border dark:border-slate-700 border-slate-300 rounded-xl outline-none focus:border-emerald-500 dark:text-white text-slate-900 shadow-2xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ======================================================= */}
              {/* M-PESA STK PUSH (AUTOMATIC ON PHONE)                    */}
              {/* ======================================================= */}
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl dark:bg-slate-950/70 bg-slate-50 border dark:border-slate-800 border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold dark:text-slate-300 text-slate-700">
                        Payment Amount:
                      </span>
                      <span className="text-[10px] text-emerald-600 dark:text-teal-400 font-bold">
                        Safaricom Instant STK
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60">
                      <div className="text-2xl font-extrabold dark:text-white text-slate-900 text-center">
                        {currentModalPrice}
                      </div>
                      <div className="text-[10px] text-center dark:text-slate-400 text-slate-600 mt-1">
                        {selectedPlanForPayment} Plan · {billingCycle === 'monthly' ? 'Monthly' : 'Yearly'} Billing
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleTriggerStkPush}
                      disabled={stkStatus === 'sending' || !customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !businessName.trim()}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                    >
                      {stkStatus === 'sending' ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Initiating STK Push...</span>
                        </>
                      ) : (
                        <>
                          <Smartphone className="w-4 h-4" />
                          <span>Send M-Pesa STK Push ({currentModalPrice})</span>
                        </>
                      )}
                    </button>

                    {errorMessage && (
                      <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs">
                        {errorMessage}
                      </div>
                    )}
                </div>

                {/* STK Push Simulation Dialog */}
                {stkStatus === 'prompted' && (
                  <div className="p-4 rounded-2xl bg-slate-950 border-2 border-emerald-500 text-white space-y-3 animate-fadeIn shadow-xl">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                        <span className="font-bold text-xs text-emerald-400">Safaricom M-Pesa PIN Prompt Active</span>
                      </div>
                      <span className="text-[10px] text-slate-400">Phone screen simulated</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 font-mono text-[11px] leading-relaxed text-slate-300">
                      <p className="text-white font-bold mb-1">
                        Do you want to pay {currentModalPrice} to NURICHA AUTOMATION LTD?
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Customer: {customerName}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Business: {businessName}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Account: NURICHA-{selectedPlanForPayment.toUpperCase()}-{billingCycle.toUpperCase()}
                      </p>
                      <p className="text-[10px] text-emerald-300 mt-2">
                        Enter M-Pesa PIN: • • • •
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setStkStatus('idle')}
                        className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleApproveStkSimulated}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer shadow-md transition-all active:scale-95"
                      >
                        Confirm & Approve PIN
                      </button>
                    </div>
                  </div>
                )}

                {/* STK Push Success Banner */}
                {stkStatus === 'success' && (
                  <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500 text-emerald-200 space-y-2 animate-fadeIn shadow-lg">
                    <div className="flex items-center gap-2 font-bold text-white text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span>M-Pesa Payment Received! (Ref: QK87JH29LM)</span>
                    </div>
                    <p className="text-[11px] text-emerald-300">
                      {currentModalPrice} paid successfully from {customerPhone}. Your {selectedPlanForPayment} plan has been activated immediately.
                    </p>
                    <div className="text-[10px] text-emerald-400 space-y-0.5">
                      <p>Customer: {customerName}</p>
                      <p>Business: {businessName}</p>
                      <p>Email: {customerEmail}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowMpesaModal(false)}
                      className="mt-2 w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs cursor-pointer"
                    >
                      Continue to Dashboard
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom Support Banner */}
              <div className="p-3 rounded-xl dark:bg-slate-950/50 bg-slate-100 flex items-center justify-between text-[11px] dark:text-slate-400 text-slate-600">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Instant automated activation via Safaricom Daraja API.</span>
                </div>
                <a
                  href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
                    `Hi Ken Vilgax! I need assistance with M-Pesa payment for the ${selectedPlanForPayment} plan (${currentModalPrice}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 dark:text-teal-400 font-bold hover:underline shrink-0"
                >
                  WhatsApp Help
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
