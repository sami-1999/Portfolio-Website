import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_ATTACHMENT_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/png",
  "image/jpeg",
];

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get("name")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim() ?? "";
    const subject = formData.get("subject")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";
    const honeypot = formData.get("honeypot")?.toString().trim() ?? "";
    const captchaA = Number(formData.get("captchaA"));
    const captchaB = Number(formData.get("captchaB"));
    const captchaAnswer = Number(formData.get("captchaAnswer"));
    const attachment = formData.get("attachment");

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Honeypot: real users never fill this hidden field
    if (honeypot) {
      return NextResponse.json({ error: "Submission rejected" }, { status: 400 });
    }

    if (Number.isNaN(captchaA) || Number.isNaN(captchaB) || captchaAnswer !== captchaA + captchaB) {
      return NextResponse.json({ error: "Captcha verification failed" }, { status: 400 });
    }

    const attachments: { filename: string; content: Buffer }[] = [];
    if (attachment instanceof File && attachment.size > 0) {
      if (attachment.size > MAX_ATTACHMENT_BYTES) {
        return NextResponse.json({ error: "Attachment must be 5MB or smaller" }, { status: 400 });
      }
      if (!ALLOWED_ATTACHMENT_TYPES.includes(attachment.type)) {
        return NextResponse.json({ error: "Unsupported attachment type" }, { status: 400 });
      }
      const buffer = Buffer.from(await attachment.arrayBuffer());
      attachments.push({ filename: attachment.name, content: buffer });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0A2540; border-bottom: 2px solid #2563EB; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>

          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Contact Details:</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
          </div>

          <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #2563EB; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Message:</h3>
            <p style="line-height: 1.6; color: #4b5563;">${message}</p>
          </div>

          <div style="margin-top: 30px; padding: 15px; background-color: #ecfdf5; border-radius: 8px;">
            <p style="margin: 0; color: #065f46; font-size: 14px;">
              <strong>Reply to:</strong> ${email}
            </p>
          </div>
        </div>
      `,
      attachments,
    };

    const autoReplyOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank you for contacting Muhammad Sami",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0A2540; border-bottom: 2px solid #2563EB; padding-bottom: 10px;">
            Thank You for Your Message!
          </h2>

          <p style="color: #4b5563; line-height: 1.6;">Hi ${name},</p>

          <p style="color: #4b5563; line-height: 1.6;">
            Thank you for reaching out through my portfolio website. I have received your message regarding
            "<strong>${subject}</strong>" and will get back to you as soon as possible.
          </p>

          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-top: 0;">Your Message Summary:</h3>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong> ${message}</p>
          </div>

          <p style="color: #4b5563; line-height: 1.6;">
            I typically respond within 24-48 hours. If you have any urgent inquiries,
            feel free to reach out to me directly via WhatsApp or phone.
          </p>

          <div style="margin-top: 30px; padding: 20px; background-color: #0A2540; border-radius: 8px; color: white;">
            <h3 style="margin-top: 0; color: #2563EB;">Muhammad Sami</h3>
            <p style="margin: 5px 0;">Full-Stack Developer & API Specialist</p>
            <p style="margin: 5px 0;"> ${process.env.EMAIL_USER}</p>
            <p style="margin: 5px 0;"> Portfolio: https://muhammadsamidev.vercel.app</p>
          </div>

          <p style="color: #6b7280; font-size: 14px; margin-top: 20px;">
            Best regards,<br>
            Muhammad Sami
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    await transporter.sendMail(autoReplyOptions);

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully! You will receive a confirmation email shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      {
        error: "Failed to send message. Please try again later or contact me directly.",
        details: process.env.NODE_ENV === "development" ? (error as Error).message : undefined,
      },
      { status: 500 }
    );
  }
}
