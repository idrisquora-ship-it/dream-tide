import { NextResponse } from "next/server";
import { Resend } from "resend";
import { serverEnv } from "@/lib/env";

type ContactBody = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;
    const { name, email, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 },
      );
    }

    const apiKey = serverEnv.resendApiKey();
    const to = serverEnv.contactEmail();

    if (!apiKey || !to) {
      return NextResponse.json(
        { error: "Contact service is not configured." },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: serverEnv.resendFromEmail(),
      to,
      replyTo: email,
      subject: `[Dreamtide] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <h2>New contact from Dreamtide</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}
