import {NextResponse} from "next/server";
import {Resend} from "resend";
import {enquirySchema} from "@/lib/enquiry";

// export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();

    if (rawBody.length > 20000) {
      return NextResponse.json({error: "Request is too large."}, {status: 413});
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({error: "Invalid request."}, {status: 400});
    }

    const result = enquirySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {error: "Please provide valid enquiry details."},
        {status: 400},
      );
    }

    const {name, email, phone, type, message, website} = result.data;

    // Reject automated submissions.

    if (website) {
      return NextResponse.json(
        {error: "Unable to process this enquiry."},
        {status: 400},
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.ENQUIRY_EMAIL;
    const sender = process.env.ENQUIRY_FROM_EMAIL;

    if (!apiKey || !recipient || !sender) {
      return NextResponse.json(
        {
          error: "Enquiry service is temporarily unavailable.",
        },
        {status: 503},
      );
    }

    const resend = new Resend(apiKey);

    const {error} = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: email,

      subject: `Deepmuscle — ${type}`,

      text: `
NEW DEEPMUSCLE ENQUIRY

Name: ${name}
Email: ${email}
Phone: ${phone}
Enquiry Type: ${type}

Message:
${message}

Sent from the Deepmuscle Nutrition website.
      `.trim(),
    });

    if (error) {
      console.error("Enquiry email delivery failed:", error.name);

      return NextResponse.json(
        {
          error: "Unable to send your enquiry. Please try again later.",
        },
        {status: 502},
      );
    }

    return NextResponse.json({success: true}, {status: 200});
  } catch {
    return NextResponse.json(
      {error: "Something went wrong. Please try again."},
      {status: 500},
    );
  }
}
