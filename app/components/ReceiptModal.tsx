'use client';

import React from 'react';
import { CheckCircle2, Download, Printer, X, HeartHandshake } from 'lucide-react';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  receiptData: {
    donorName: string;
    donorEmail: string;
    donorPhone: string;
    amount: number;
    category: string;
    transactionId: string;
    paymentMethod: string;
    date: string;
  } | null;
}

export default function ReceiptModal({ isOpen, onClose, receiptData }: ReceiptModalProps) {
  if (!isOpen || !receiptData) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-amber-100 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-yellow-600 text-white p-6 relative flex flex-col items-center text-center">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition"
          >
            <X size={20} />
          </button>
          
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3 backdrop-blur-md border border-white/30">
            <CheckCircle2 size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold tracking-wide">Offering Received!</h2>
          <p className="text-amber-100 text-sm mt-1">
            "God loves a cheerful giver." — 2 Corinthians 9:7
          </p>
        </div>

        {/* Receipt Content Body */}
        <div id="printable-receipt" className="p-6 overflow-y-auto space-y-4 text-gray-800">
          <div className="text-center pb-4 border-b border-dashed border-amber-200">
            <div className="text-xs uppercase tracking-widest text-amber-700 font-semibold mb-1">
              Official Receipt
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              IPC Church Mukilankarai Centre
            </h3>
            <p className="text-xs text-gray-500">Chithirancode, Kanyakumari District, Tamil Nadu</p>
          </div>

          {/* Amount Badge */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-center">
            <span className="text-xs text-amber-800 uppercase tracking-wider font-medium block mb-1">
              Amount Given
            </span>
            <span className="text-3xl font-extrabold text-amber-900">
              ₹{receiptData.amount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-amber-700 block mt-1 font-medium">
              Category: {receiptData.category}
            </span>
          </div>

          {/* Transaction Details */}
          <div className="space-y-2.5 text-sm bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="flex justify-between border-b border-gray-200/60 pb-2">
              <span className="text-gray-500">Transaction Ref ID</span>
              <span className="font-mono font-semibold text-gray-800 text-xs sm:text-sm">
                {receiptData.transactionId}
              </span>
            </div>
            <div className="flex justify-between border-b border-gray-200/60 pb-2">
              <span className="text-gray-500">Donor Name</span>
              <span className="font-medium text-gray-800">{receiptData.donorName || 'Anonymous Giver'}</span>
            </div>
            {receiptData.donorEmail && (
              <div className="flex justify-between border-b border-gray-200/60 pb-2">
                <span className="text-gray-500">Email</span>
                <span className="text-gray-800">{receiptData.donorEmail}</span>
              </div>
            )}
            {receiptData.donorPhone && (
              <div className="flex justify-between border-b border-gray-200/60 pb-2">
                <span className="text-gray-500">Phone</span>
                <span className="text-gray-800">{receiptData.donorPhone}</span>
              </div>
            )}
            <div className="flex justify-between border-b border-gray-200/60 pb-2">
              <span className="text-gray-500">Payment Mode</span>
              <span className="font-medium text-amber-700">{receiptData.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date & Time</span>
              <span className="text-gray-800">{receiptData.date}</span>
            </div>
          </div>

          <div className="text-center text-xs text-gray-500 pt-2 italic">
            Thank you for your cheerful support towards God's ministry and work!
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-white border border-amber-300 text-amber-900 rounded-xl font-medium hover:bg-amber-50 transition shadow-sm"
          >
            <Printer size={18} />
            Print Receipt
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 px-4 bg-amber-800 text-white rounded-xl font-medium hover:bg-amber-900 transition shadow-md"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
