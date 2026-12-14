import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, currency = 'INR', category = 'Offering', donorName = '', donorEmail = '' } = body;

    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      return NextResponse.json(
        { success: false, error: 'Valid amount is required' },
        { status: 400 }
      );
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    // Check if live/test credentials exist in env
    if (keyId && keySecret && !keyId.includes('your_key_id')) {
      const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret,
      });

      const options = {
        amount: Math.round(Number(amount) * 100), // amount in paise
        currency: currency,
        receipt: `rcpt_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        notes: {
          category,
          donorName,
          donorEmail,
          purpose: 'IPC Church Offering / Donation',
        },
      };

      const order = await razorpay.orders.create(options);
      return NextResponse.json({
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: keyId,
        mode: 'live_razorpay',
      });
    }

    // Fallback demo mode when keys are not configured yet
    const demoOrderId = `order_demo_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    return NextResponse.json({
      success: true,
      orderId: demoOrderId,
      amount: Math.round(Number(amount) * 100),
      currency: currency,
      keyId: keyId || 'rzp_test_demo_key',
      mode: 'demo_mode',
      message: 'Razorpay keys not configured in .env.local yet - running in demo mode.',
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to create payment order' },
      { status: 500 }
    );
  }
}
