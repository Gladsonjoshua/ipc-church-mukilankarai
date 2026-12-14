import React from 'react';
import { Metadata } from 'next';
import OfferingForm from '../components/OfferingForm';
import { Heart, ShieldCheck, Gift, Church, HelpCircle, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Offering & Tithes | IPC Church Mukilankarai Centre',
  description:
    'Give your offerings, tithes, and donations securely online to IPC Church Mukilankarai Centre, Chithirancode. Support God\'s work via UPI, GPay, Cards, or Direct Bank Transfer.',
};

export default function OfferingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/40 via-white to-amber-50/30 text-gray-800">
      {/* Hero Header Banner */}
      <section className="bg-gradient-to-r from-amber-950 via-amber-900 to-yellow-900 text-white pt-12 pb-20 px-4 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-800/60 rounded-full border border-amber-500/30 text-amber-200 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md">
            <Heart size={16} className="text-amber-400" />
            <span>Online Giving / இணையவழி காணிக்கை</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Honour the Lord with Your Substance
          </h1>

          <p className="text-amber-100 text-base sm:text-lg max-w-2xl mx-auto italic font-serif">
            "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver."
            <span className="block text-amber-300 font-sans text-sm font-semibold mt-1 font-normal">
              — 2 Corinthians 9:7
            </span>
          </p>

          <p className="text-amber-200/90 text-sm max-w-xl mx-auto leading-relaxed">
            அவரவர் தங்கள் இருதயத்தில் நியமித்தபடியே கொடுக்கக்கடவன்; மனவேதனையோடல்ல, கட்டாயத்தோடுமல்ல; உற்சாகமாய்க் கொடுக்கிறவனிடத்தில் தேவன் பிரியமாயிருக்கிறார்.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
      </section>

      {/* Main Offering Form Section */}
      <main className="-mt-10 px-4 pb-16 relative z-20">
        <OfferingForm />

        {/* Why We Give / Purpose Info Cards */}
        <section className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-md flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold">
              <Church size={24} />
            </div>
            <h3 className="font-bold text-gray-900 text-base">Church Ministry & Worship</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Supports daily church activities, Sunday worship services, pastoral care, and facility maintenance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-md flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold">
              <Gift size={24} />
            </div>
            <h3 className="font-bold text-gray-900 text-base">Gospel & Village Missions</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Funds outreach programs, village evangelism, tracts distribution, and mission branch churches.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-md flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-800 rounded-2xl flex items-center justify-center font-bold">
              <ShieldCheck size={24} />
            </div>
            <h3 className="font-bold text-gray-900 text-base">100% Transparent & Secure</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              All contributions are managed with strict church financial accountability and digital receipt confirmation.
            </p>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="max-w-4xl mx-auto mt-16 bg-white p-8 rounded-3xl border border-amber-100 shadow-xl space-y-6">
          <div className="flex items-center gap-3 border-b border-amber-100 pb-4">
            <HelpCircle className="text-amber-800" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4 text-sm">
            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-950 mb-1 flex items-center gap-2">
                <CheckCircle size={16} className="text-amber-700" />
                Is giving online safe and secure?
              </h4>
              <p className="text-gray-700 text-xs leading-relaxed pl-6">
                Yes. All transactions are processed through Razorpay's 256-bit SSL encrypted payment gateway complying with PCI-DSS security standards. No card details or banking credentials are stored on our servers.
              </p>
            </div>

            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-950 mb-1 flex items-center gap-2">
                <CheckCircle size={16} className="text-amber-700" />
                Can I give via Google Pay or PhonePe directly?
              </h4>
              <p className="text-gray-700 text-xs leading-relaxed pl-6">
                Yes! Select the <strong>"Direct Bank / QR Code"</strong> tab above to scan our official church UPI QR code directly inside Google Pay, PhonePe, Paytm, or BHIM app.
              </p>
            </div>

            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-950 mb-1 flex items-center gap-2">
                <CheckCircle size={16} className="text-amber-700" />
                Will I receive an offering receipt?
              </h4>
              <p className="text-gray-700 text-xs leading-relaxed pl-6">
                Yes. Upon successful online payment, an official digital receipt with transaction reference ID is generated on screen which you can print or save.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
