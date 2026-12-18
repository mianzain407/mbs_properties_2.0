import { NextResponse } from 'next/server';
import { contactDetails } from '@/data/navigation';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';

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

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanCountry = country.trim();
    const cleanInterest = (investmentInterest || 'Institutional Real Estate').toString().trim();
    const cleanBracket = (capitalBracket || 'Official Payment Plan Inquiry').toString().trim();
    const cleanInvestorType = (investorType || 'Overseas Pakistani').toString().trim();
    const cleanMessage = message
      ? message.toString().trim().slice(0, 2000)
      : 'Private consultation request initiated.';

    const referenceId = `mbs_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    if (isSupabaseConfigured()) {
      try {
        const supabase = getSupabaseClient();
        const { error: dbError } = await supabase.from('consultation_leads').insert({
          reference_id: referenceId,
          full_name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          country: cleanCountry,
          investor_type: cleanInvestorType,
          investment_interest: cleanInterest,
          capital_bracket: cleanBracket,
          message: cleanMessage,
          status: 'New',
        });
        if (dbError) {
          console.error('[Consultation Supabase Insert Warning]', dbError.message);
        }
      } catch (dbErr) {
        console.error('[Consultation Supabase Exception]', dbErr);
      }
    }

    const whatsappSummary = [
      `Assalam-o-Alaikum MBS Properties (Ref: ${referenceId})`,
      `Name: ${cleanName}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      `Email: ${cleanEmail}`,
      `Country: ${cleanCountry}`,
      `Investor Profile: ${cleanInvestorType}`,
      `Target Allocation: ${cleanInterest}`,
      `Details: ${cleanMessage}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${contactDetails.companyWhatsapp}?text=${encodeURIComponent(
      whatsappSummary
    )}`;

    return NextResponse.json(
      {
        success: true,
        referenceId,
        whatsappUrl,
        message:
          'Your advisory inquiry has been saved and prepared for direct WhatsApp dispatch (+92 320 7000699).',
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
