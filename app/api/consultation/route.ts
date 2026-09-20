import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      country,
      investmentInterest,
      capitalBracket,
      investorType,
      message,
    } = body;

    // Server-side validation
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid full name (minimum 2 characters).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid corporate or personal email address.' },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== 'string' || phone.trim().length < 7) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid WhatsApp / contact phone number with country code.' },
        { status: 400 }
      );
    }

    if (!country || typeof country !== 'string' || country.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Please specify your country of residence.' },
        { status: 400 }
      );
    }

    // Sanitized record representation for advisory triage
    const consultationRecord = {
      id: `mbs_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      receivedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      country: country.trim(),
      investmentInterest: investmentInterest || 'Institutional Real Estate',
      capitalBracket: capitalBracket || 'Private Allocation',
      investorType: investorType || 'High-Net-Worth Investor',
      message: message ? message.trim().slice(0, 2000) : 'Private consultation request initiated.',
    };

    // Log structured entry for auditability (avoiding secret leaks)
    console.log('[MBS Advisory Lead Ingestion]', {
      id: consultationRecord.id,
      timestamp: consultationRecord.receivedAt,
      country: consultationRecord.country,
      interest: consultationRecord.investmentInterest,
      investorType: consultationRecord.investorType,
    });

    return NextResponse.json(
      {
        success: true,
        referenceId: consultationRecord.id,
        message:
          'Your advisory inquiry has been registered with the MBS Properties Private Client Desk. A senior partner will contact you shortly.',
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[Consultation API Error]', err);
    return NextResponse.json(
      {
        success: false,
        error: 'Unable to process inquiry at this moment. Please reach our direct desk via WhatsApp.',
      },
      { status: 500 }
    );
  }
}
