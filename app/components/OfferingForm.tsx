'use client';

import React, { useState, useEffect } from 'react';
import { Heart, ShieldCheck, CreditCard, QrCode, Lock, Sparkles, CheckCircle2, User, Mail, Phone, FileText } from 'lucide-react';
import BankTransferInfo from './BankTransferInfo';
import ReceiptModal from './ReceiptModal';

// Declare Razorpay on window interface for TypeScript
declare global {
  interface Window {
    Razorpay: any;
  }
}

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

const OFFERING_CATEGORIES = [
  { id: 'tithe', nameEn: 'Tithe', nameTa: 'தசமபாகம்', desc: '10% of income dedicated to God' },
  { id: 'general', nameEn: 'General Offering', nameTa: 'பொது காணிக்கை', desc: 'General church operations & ministry' },
  { id: 'building', nameEn: 'Building Fund', nameTa: 'கட்டிட நிதியம்', desc: 'Church infrastructure & development' },
  { id: 'mission', nameEn: 'Mission & Evangelism', nameTa: 'சுவிசேஷ ஊழியம்', desc: 'Outreach & village gospel ministry' },
  { id: 'sunday_school', nameEn: 'Sunday School', nameTa: 'சண்டே ஸ்கூல்', desc: 'Youth & Children ministry support' },
];

export default function OfferingForm() {
  const [amount, setAmount] = useState<number | ''>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('tithe');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'online' | 'bank'>('online');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Receipt Modal State
  const [receiptData, setReceiptData] = useState<any>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState<boolean>(false);

  // Dynamically load Razorpay SDK script into document head
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const getEffectiveAmount = (): number => {
    if (typeof amount === 'number') return amount;
    const parsed = parseFloat(customAmount);
    return isNaN(parsed) ? 0 : parsed;
  };

  const handleAmountSelect = (val: number) => {
    setAmount(val);
    setCustomAmount('');
    setErrorMessage(null);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    setAmount('');
    setErrorMessage(null);
  };

  const selectedCategoryObj = OFFERING_CATEGORIES.find((c) => c.id === selectedCategory) || OFFERING_CATEGORIES[0];

  const handleOnlinePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const finalAmount = getEffectiveAmount();
    if (!finalAmount || finalAmount < 10) {
      setErrorMessage('Please enter an amount of at least ₹10');
      return;
    }

    if (!isAnonymous && !donorName.trim()) {
      setErrorMessage('Please enter your name or check "Give Anonymously"');
      return;
    }

    setLoading(true);

    try {
      // 1. Call server API to create Razorpay Order
      const res = await fetch('/api/payment/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          currency: 'INR',
          category: selectedCategoryObj.nameEn,
          donorName: isAnonymous ? 'Anonymous' : donorName,
          donorEmail: isAnonymous ? '' : donorEmail,
        }),
      });

      const orderData = await res.json();

      if (!orderData.success) {
        throw new Error(orderData.error || 'Failed to create payment order');
      }

      // 2. If Razorpay SDK is loaded and keys are live
      if (window.Razorpay && orderData.mode === 'live_razorpay') {
        const options = {
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: 'IPC Church Mukilankarai Centre',
          description: `${selectedCategoryObj.nameEn} (${selectedCategoryObj.nameTa})`,
          image: '/logo.png',
          order_id: orderData.orderId,
          handler: async function (response: any) {
            // Verify payment
            const verifyRes = await fetch('/api/payment/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              setReceiptData({
                donorName: isAnonymous ? 'Anonymous Giver' : donorName,
                donorEmail: isAnonymous ? '' : donorEmail,
                donorPhone: isAnonymous ? '' : donorPhone,
                amount: finalAmount,
                category: `${selectedCategoryObj.nameEn} (${selectedCategoryObj.nameTa})`,
                transactionId: response.razorpay_payment_id,
                paymentMethod: 'Online Payment (UPI/Card)',
                date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
              });
              setIsReceiptOpen(true);
            } else {
              setErrorMessage('Payment verification failed. Please contact church office.');
            }
          },
          prefill: {
            name: isAnonymous ? 'Anonymous' : donorName,
            email: donorEmail,
            contact: donorPhone,
          },
          theme: {
            color: '#78350f', // Warm Amber 900
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response: any) {
          setErrorMessage(`Payment failed: ${response.error.description}`);
        });
        rzp.open();
        setLoading(false);
      } else {
        // Fallback Demo Mode execution when live credentials aren't supplied yet
        setTimeout(() => {
          setReceiptData({
            donorName: isAnonymous ? 'Anonymous Giver' : donorName || 'Devoted Giver',
            donorEmail: isAnonymous ? '' : donorEmail,
            donorPhone: isAnonymous ? '' : donorPhone,
            amount: finalAmount,
            category: `${selectedCategoryObj.nameEn} (${selectedCategoryObj.nameTa})`,
            transactionId: orderData.orderId || `pay_demo_${Date.now()}`,
            paymentMethod: 'Online Payment (Demo Mode)',
            date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          });
          setIsReceiptOpen(true);
          setLoading(false);
        }, 1200);
      }
    } catch (err: any) {
      console.error('Payment Error:', err);
      setErrorMessage(err.message || 'An error occurred while processing payment');
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Payment Method Selector Tabs */}
      <div className="flex bg-amber-100/60 p-1.5 rounded-2xl border border-amber-200/70 max-w-md mx-auto shadow-inner">
        <button
          type="button"
          onClick={() => setActiveTab('online')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
            activeTab === 'online'
              ? 'bg-amber-900 text-white shadow-md'
              : 'text-amber-900 hover:bg-amber-200/50'
          }`}
        >
          <CreditCard size={18} />
          <span>Pay Online (UPI / Card)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('bank')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
            activeTab === 'bank'
              ? 'bg-amber-900 text-white shadow-md'
              : 'text-amber-900 hover:bg-amber-200/50'
          }`}
        >
          <QrCode size={18} />
          <span>Direct Bank / QR Code</span>
        </button>
      </div>

      {/* ONLINE PAYMENT FORM */}
      {activeTab === 'online' ? (
        <form
          onSubmit={handleOnlinePayment}
          className="bg-white rounded-3xl shadow-xl border border-amber-100 overflow-hidden"
        >
          {/* Form Header */}
          <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-yellow-800 text-white p-6 sm:p-8 relative overflow-hidden">
            <div className="relative z-10 flex items-center gap-3">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                <Heart size={28} className="text-amber-300 animate-pulse" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Online Offering / காணிக்கை</h2>
                <p className="text-amber-100 text-xs sm:text-sm mt-0.5">
                  Secure online payment via UPI, Credit/Debit Cards, Netbanking & Wallets
                </p>
              </div>
            </div>
            {/* Background Decorative Pattern */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none" />
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Error Banner */}
            {errorMessage && (
              <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-xl flex items-center justify-between">
                <span>{errorMessage}</span>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  className="text-red-500 hover:text-red-800 font-bold text-lg leading-none"
                >
                  &times;
                </button>
              </div>
            )}

            {/* 1. Category Selection */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-800 uppercase tracking-wider block">
                1. Select Offering Purpose / வகை
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {OFFERING_CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                        isSelected
                          ? 'border-amber-700 bg-amber-50/90 ring-2 ring-amber-600 shadow-sm'
                          : 'border-gray-200 hover:border-amber-300 hover:bg-amber-50/30'
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-amber-950 text-sm">{cat.nameEn}</span>
                          {isSelected && <CheckCircle2 size={18} className="text-amber-700 shrink-0" />}
                        </div>
                        <div className="text-amber-800 text-xs font-semibold mt-0.5">{cat.nameTa}</div>
                      </div>
                      <span className="text-[11px] text-gray-500 mt-2 block">{cat.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Amount Selection */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-gray-800 uppercase tracking-wider block">
                2. Select Amount (₹) / தொகை
              </label>
              
              {/* Preset Buttons */}
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {PRESET_AMOUNTS.map((amt) => {
                  const isSelected = amount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleAmountSelect(amt)}
                      className={`py-3 px-4 rounded-xl font-bold text-base transition-all ${
                        isSelected
                          ? 'bg-amber-800 text-white shadow-md scale-[1.02]'
                          : 'bg-gray-100 text-gray-800 hover:bg-amber-100 hover:text-amber-900'
                      }`}
                    >
                      ₹{amt.toLocaleString('en-IN')}
                    </button>
                  );
                })}
              </div>

              {/* Custom Amount Input */}
              <div className="relative mt-2">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-lg">
                  ₹
                </span>
                <input
                  type="number"
                  placeholder="Or enter custom amount in Rupees"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  min="10"
                  className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-700 focus:bg-white text-gray-900 font-semibold outline-none transition"
                />
              </div>
            </div>

            {/* 3. Donor Details */}
            <div className="space-y-4 pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-gray-800 uppercase tracking-wider block">
                  3. Giver Information / விவரங்கள்
                </label>

                {/* Anonymous Toggle */}
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-semibold text-amber-900 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="rounded border-amber-400 text-amber-800 focus:ring-amber-700"
                  />
                  <span>Give Anonymously</span>
                </label>
              </div>

              {!isAnonymous && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Your Full Name *"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      required={!isAnonymous}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-700 focus:bg-white text-sm outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Mail size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Email Address (for receipt)"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-700 focus:bg-white text-sm outline-none"
                    />
                  </div>

                  <div className="relative">
                    <Phone size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="Mobile Phone (Optional)"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-700 focus:bg-white text-sm outline-none"
                    />
                  </div>

                  <div className="relative">
                    <FileText size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Special Prayer Note / Remark (Optional)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-700 focus:bg-white text-sm outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button & Badges */}
            <div className="pt-4 border-t border-gray-100 space-y-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-amber-800 via-amber-700 to-yellow-700 hover:from-amber-900 hover:to-amber-800 text-white font-extrabold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 active:scale-[0.99]"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Secure Gateway...</span>
                  </div>
                ) : (
                  <>
                    <Sparkles size={22} />
                    <span>
                      Proceed to Give ₹
                      {getEffectiveAmount() ? getEffectiveAmount().toLocaleString('en-IN') : '0'}
                    </span>
                  </>
                )}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500 pt-2">
                <span className="flex items-center gap-1.5">
                  <Lock size={14} className="text-green-600" /> 256-Bit SSL Encrypted
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-amber-700" /> Instant Receipt Generated
                </span>
                <span className="flex items-center gap-1.5">
                  <CreditCard size={14} className="text-blue-600" /> GPay, PhonePe, Cards & NetBanking
                </span>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <BankTransferInfo amount={getEffectiveAmount()} category={selectedCategoryObj.nameEn} />
      )}

      {/* Transaction Receipt Confirmation Modal */}
      <ReceiptModal
        isOpen={isReceiptOpen}
        onClose={() => setIsReceiptOpen(false)}
        receiptData={receiptData}
      />
    </div>
  );
}
