import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, subject, message } = body;

    if (!firstName || !lastName || !email || !phone) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const fullName = `${firstName} ${lastName}`.trim();
    const inquirySubject = subject?.trim() || "General Project Inquiry";

    await transporter.sendMail({
      from: `"Website Inquiry" <${process.env.EMAIL_USER}>`,
      to: process.env.OWNER_EMAIL,
      replyTo: email,
      subject: `New Inquiry: ${inquirySubject} — ${fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 16px; overflow: hidden;">
          <div style="background: #0F0F12; padding: 24px 28px; border-bottom: 4px solid #FF8200;">
            <h2 style="color: #ffffff; margin: 0; font-size: 20px;">New Project Inquiry</h2>
            <p style="color: #FF8200; margin: 6px 0 0; font-size: 13px; font-weight: bold;">${inquirySubject}</p>
          </div>
          <div style="padding: 28px; background: #ffffff; color: #171717;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 10px 0; color: #737373; width: 140px;"><strong>Client Name:</strong></td>
                <td style="padding: 10px 0; font-weight: 600;">${fullName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #737373;"><strong>Email:</strong></td>
                <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #ff4d00; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #737373;"><strong>Phone / WhatsApp:</strong></td>
                <td style="padding: 10px 0;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #737373;"><strong>Service / Subject:</strong></td>
                <td style="padding: 10px 0;">${inquirySubject}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background: #fafafa; border-left: 3px solid #FF8200; border-radius: 8px;">
              <p style="margin: 0 0 6px; font-size: 12px; color: #737373; text-transform: uppercase; letter-spacing: 0.05em;"><strong>Project Brief</strong></p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${
                message?.trim() || "No additional brief provided."
              }</p>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact email error:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again." },
      { status: 500 }
    );
  }
}