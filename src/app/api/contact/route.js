import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import pool from '@/lib/db';

const smtpPort = Number(process.env.SMTP_PORT) || 465;
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { name, email, phone, service, message } = payload;
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    typeof email !== 'string' ||
    !email.trim()
  ) {
    return NextResponse.json(
      { error: 'Name and email are required' },
      { status: 400 }
    );
  }

  if (
    [phone, service, message].some(
      (value) => value !== undefined && typeof value !== 'string'
    )
  ) {
    return NextResponse.json(
      { error: 'Optional fields must be text' },
      { status: 400 }
    );
  }

  let result;
  try {
    [result] = await pool.execute(
      `INSERT INTO inquiries
        (full_name, work_email, phone, service_interest, message, created_at)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [
        name.trim(),
        email.trim(),
        phone?.trim() || '',
        service?.trim() || '',
        message?.trim() || '',
      ]
    );
  } catch (error) {
    console.error('Contact API database error:', error);
    return NextResponse.json(
      { error: 'We could not save your inquiry right now. Please try again later.' },
      { status: 503 }
    );
  }

  let notificationSent = false;
  if (
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.SMTP_PASS !== 'your_email_password_here'
  ) {
    try {
      await transporter.sendMail({
        from: `"GlobusPhere Website" <${process.env.SMTP_USER}>`,
        to: process.env.NOTIFY_EMAIL || 'info@globusphere.com',
        replyTo: email.trim(),
        subject: `New Consultation Lead: ${name.trim()} (${service || 'General'})`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1e293b;">
            <h2 style="color: #0284c7;">New Website Consultation Inquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Service Interest:</strong> ${service || 'Not specified'}</p>
            <p><strong>Message:</strong><br/>${message || 'No additional details'}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p style="font-size: 12px; color: #64748b;">
              Lead ID #${result.insertId} • Sent from globusphere.com
            </p>
          </div>
        `,
      });
      notificationSent = true;
    } catch (error) {
      console.error('Contact notification error:', error);
    }
  }

  return NextResponse.json(
    { success: true, id: result.insertId, notificationSent },
    { status: 201 }
  );
}
