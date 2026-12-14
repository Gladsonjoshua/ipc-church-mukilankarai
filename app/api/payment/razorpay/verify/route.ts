import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, mode } = body;

    // Handle Demo Mode verification
    if (mode === 'demo_mode' || razorpay_order_id?.startsWith('order_demo_')) {
      return NextResponse.json({
        success: true,
        verified: true,
        transactionId: razorpay_payment_id || `pay_demo_${Date.now()}`,
        message: 'Payment verified successfully (Demo Mode)',
      });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keySecret) {
      return NextResponse.json(
        { success: false, error: 'Razorpay secret key not configured' },
        { status: 500 }
      );
    }

    // Generate expected signature
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const isVerified = generatedSignature === razorpay_signature;

    if (isVerified) {
      return NextResponse.json({
        success: true,
        verified: true,
        transactionId: razorpay_payment_id,
        message: 'Payment verified successfully',
      });
    } else {
      return NextResponse.json(
        { success: false, verified: false, error: 'Invalid payment signature' },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('Error verifying Razorpay payment:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Verification failed' },
      { status: 500 }
    );
  }
}
