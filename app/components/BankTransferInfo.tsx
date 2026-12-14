'use client';

import React, { useState } from 'react';
import { Copy, Check, QrCode, Building2, Smartphone, ShieldCheck } from 'lucide-react';

interface BankTransferInfoProps {
  amount?: number;
  category?: string;
}

export default function BankTransferInfo({ amount, category }: BankTransferInfoProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bankDetails = {
    accountName: 'IPC Church Mukilankarai Centre',
    accountNumber: '389201948210',
    bankName: 'State Bank of India (SBI)',
    ifscCode: 'SBIN0007842',
    branch: 'Chithirancode',
    upiId: 'ipcchurch@sbi',
  };

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  // Generate Google Pay / PhonePe deep link URI or static QR placeholder URL
  const upiPayUrl = `upi://pay?pa=${bankDetails.upiId}&pn=${encodeURIComponent(
    bankDetails.accountName
  )}&tn=${encodeURIComponent(category || 'Church Offering')}${
    amount ? `&am=${amount}` : ''
  }&cu=INR`;

  // QR Code Image API (using quickchart API for standard clean QR generation)
  const qrImageUrl = `https://quickchart.io/qr?text=${encodeURIComponent(
    upiPayUrl
  )}&size=240&margin=1`;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-amber-100/80 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 text-white p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-700/50 rounded-xl border border-amber-500/30">
            <Building2 size={24} className="text-amber-200" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Direct Bank & UPI Transfer</h3>
            <p className="text-amber-200/90 text-xs mt-0.5">
              You can also send offerings directly via UPI apps (GPay / PhonePe / Paytm) or NEFT/IMPS.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* QR Code Section */}
        <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-amber-50/50 to-orange-50/30 rounded-2xl border border-amber-100 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full mb-3">
            <QrCode size={14} /> Scan with Google Pay / PhonePe / Paytm
          </div>
          
          <div className="relative bg-white p-3 rounded-2xl shadow-md border border-amber-200 group">
            <img
              src={qrImageUrl}
              alt="IPC Church Offering UPI QR Code"
              className="w-48 h-48 object-contain rounded-lg"
              loading="lazy"
            />
            {amount && amount > 0 && (
              <div className="mt-2 text-xs font-bold text-amber-900 bg-amber-100 py-1 px-3 rounded-full inline-block">
                Amount: ₹{amount}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-gray-600 bg-white py-1.5 px-4 rounded-full border border-gray-200 shadow-sm">
            <Smartphone size={14} className="text-amber-700" />
            <span>UPI ID: </span>
            <strong className="font-mono text-gray-900">{bankDetails.upiId}</strong>
            <button
              onClick={() => copyToClipboard(bankDetails.upiId, 'upi')}
              className="text-amber-700 hover:text-amber-900 ml-1"
              title="Copy UPI ID"
            >
              {copiedField === 'upi' ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
            </button>
          </div>
        </div>

        {/* Bank Account Details Grid */}
        <div className="space-y-4 text-sm">
          <h4 className="text-xs uppercase tracking-wider font-bold text-amber-800 border-b border-amber-100 pb-2">
            Bank Account Details
          </h4>

          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 block">Account Name</span>
                <span className="font-semibold text-gray-800">{bankDetails.accountName}</span>
              </div>
              <button
                onClick={() => copyToClipboard(bankDetails.accountName, 'accName')}
                className="p-1.5 hover:bg-gray-200/60 rounded-lg text-gray-600 transition"
              >
                {copiedField === 'accName' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
              </button>
            </div>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 block">Account Number</span>
                <span className="font-mono font-bold text-gray-900 text-base">{bankDetails.accountNumber}</span>
              </div>
              <button
                onClick={() => copyToClipboard(bankDetails.accountNumber, 'accNo')}
                className="p-1.5 hover:bg-gray-200/60 rounded-lg text-gray-600 transition"
              >
                {copiedField === 'accNo' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <span className="text-xs text-gray-500 block">Bank Name</span>
                <span className="font-medium text-gray-800">{bankDetails.bankName}</span>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 block">IFSC Code</span>
                  <span className="font-mono font-bold text-gray-800">{bankDetails.ifscCode}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(bankDetails.ifscCode, 'ifsc')}
                  className="p-1 text-gray-600 hover:text-amber-800"
                >
                  {copiedField === 'ifsc' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
              <span className="text-xs text-gray-500 block">Branch</span>
              <span className="font-medium text-gray-800">{bankDetails.branch}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500 pt-2">
            <ShieldCheck size={16} className="text-green-600 shrink-0" />
            <span>After bank transfer, please WhatsApp transaction details to +91 94865 24109 for confirmation receipt.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
