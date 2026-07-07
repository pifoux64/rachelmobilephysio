import { NextResponse } from "next/server";

/**
 * PLACEHOLDER contact API endpoint.
 *
 * To connect a real email service:
 * 1. Resend: https://resend.com/docs/send-with-nextjs
 *    - Add RESEND_API_KEY to .env.local
 *    - Install: npm install resend
 *    - Send email via resend.emails.send({ ... })
 *
 * 2. Formspree: https://formspree.io/
 *    - Create a form and POST to https://formspree.io/f/YOUR_FORM_ID
 *
 * 3. Nodemailer / SMTP: configure your preferred SMTP provider
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot check (if sent from a modified client)
    if (body.website) {
      return NextResponse.json({ success: true });
    }

    // Log for development — replace with actual email sending
    console.log("[Contact form submission]", {
      name: body.name,
      email: body.email,
      phone: body.phone,
      preferredContact: body.preferredContact,
      message: body.message,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
