'use client';

import { useState } from 'react';
import { HandHeart, Send, ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const PASTOR_WHATSAPP = '917598099598'; // India country code + number

export default function PrayerRequestPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    prayerType: '',
    request: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const prayerTypes = [
    'Healing & Health',
    'Family & Relationships',
    'Financial Breakthrough',
    'Salvation of Loved Ones',
    'Career & Employment',
    'Marriage & Children',
    'Peace & Strength',
    'Other',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message =
      `🙏 *PRAYER REQUEST*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📞 *Phone:* ${form.phone || 'Not provided'}\n` +
      `📌 *Prayer Type:* ${form.prayerType}\n\n` +
      `📝 *Prayer Request:*\n${form.request}\n\n` +
      `_Sent via IPC Church Mukilankarai Centre Website_`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${PASTOR_WHATSAPP}?text=${encoded}`;

    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  const handleAnother = () => {
    setForm({ name: '', phone: '', prayerType: '', request: '' });
    setSubmitted(false);
  };

  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0d2a6b 0%, #1a1a2e 50%, #0d2a6b 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 16px' }}>

      {/* Back Button */}
      <div style={{ width: '100%', maxWidth: '680px', marginBottom: '24px' }}>
        <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontWeight: 600, fontSize: '15px', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#f59e0b')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
        >
          <ArrowLeft size={18} />
          Back to About Us
        </Link>
      </div>

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: '680px',
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: '24px',
        padding: '48px 40px',
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)',
      }}>

        {!submitted ? (
          <>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <div style={{ background: 'rgba(245,158,11,0.15)', borderRadius: '50%', padding: '20px', border: '2px solid rgba(245,158,11,0.3)' }}>
                  <HandHeart size={52} color="#f59e0b" strokeWidth={1.5} />
                </div>
              </div>
              <h1 style={{ color: '#fff', fontSize: '32px', fontWeight: 800, margin: '0 0 10px' }}>
                Submit a Prayer Request
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
                Share your need with us. Our pastor will pray for you personally.<br />
                Your request will be sent directly via WhatsApp. 🙏
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              {/* Name */}
              <div>
                <label style={labelStyle}>Your Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                />
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Phone Number (optional)</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Your contact number"
                  style={inputStyle}
                  onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                />
              </div>

              {/* Prayer Type */}
              <div>
                <label style={labelStyle}>Prayer Category *</label>
                <select
                  name="prayerType"
                  required
                  value={form.prayerType}
                  onChange={handleChange}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                >
                  <option value="">Select a category...</option>
                  {prayerTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Prayer Request */}
              <div>
                <label style={labelStyle}>Your Prayer Request *</label>
                <textarea
                  name="request"
                  required
                  rows={5}
                  value={form.request}
                  onChange={handleChange}
                  placeholder="Please share your prayer need in detail. Everything is kept confidential..."
                  style={{ ...inputStyle, resize: 'vertical', minHeight: '130px', lineHeight: '1.6' }}
                  onFocus={e => Object.assign(e.target.style, inputFocusStyle)}
                  onBlur={e => Object.assign(e.target.style, inputStyle)}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: '#fff', border: 'none', borderRadius: '12px',
                  padding: '16px 32px', fontSize: '17px', fontWeight: 700,
                  cursor: 'pointer', transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
                  marginTop: '8px',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,211,102,0.5)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.35)'; }}
              >
                <Send size={20} />
                Send via WhatsApp to Pastor
              </button>

              <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '13px', margin: 0 }}>
                🔒 Your request is confidential and will only be seen by the pastor.
              </p>
            </form>
          </>
        ) : (
          /* Success Screen */
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <div style={{ background: 'rgba(37,211,102,0.15)', borderRadius: '50%', padding: '24px', border: '2px solid rgba(37,211,102,0.4)' }}>
                <CheckCircle size={64} color="#25D366" />
              </div>
            </div>
            <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 800, margin: '0 0 12px' }}>
              Prayer Request Sent! 🙏
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '16px', lineHeight: 1.7, margin: '0 0 32px' }}>
              Your prayer request has been sent to the pastor via WhatsApp.<br />
              We will be praying for you. God bless you!
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={handleAnother}
                style={{
                  background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '10px', padding: '12px 24px', fontWeight: 600, cursor: 'pointer', fontSize: '15px',
                }}
              >
                Submit Another Request
              </button>
              <Link href="/" style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff',
                borderRadius: '10px', padding: '12px 24px', fontWeight: 600, textDecoration: 'none', fontSize: '15px',
              }}>
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  color: 'rgba(255,255,255,0.8)',
  fontSize: '14px',
  fontWeight: 600,
  marginBottom: '8px',
  letterSpacing: '0.3px',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.07)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '10px',
  padding: '13px 16px',
  color: '#fff',
  fontSize: '15px',
  outline: 'none',
  transition: 'border-color 0.2s, background 0.2s',
  boxSizing: 'border-box',
};

const inputFocusStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid #f59e0b',
  borderRadius: '10px',
  padding: '13px 16px',
  color: '#fff',
  fontSize: '15px',
  outline: 'none',
  transition: 'border-color 0.2s, background 0.2s',
  boxSizing: 'border-box',
};
